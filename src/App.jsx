import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const cards = [
    {
      type: "hero",
      content: (
        <div className="hero-center">
          <h1 className="hero-title">祝大美女林佳珉生日快乐！！</h1>
          <p className="hero-subtitle">来自...另一个姓林的</p>
        </div>
      ),
    },
    {
      type: "timeline",
      content: (
        <div className="timeline-box">
          <div className="timeline-item ti-1">2024.3.28</div>
          <div className="timeline-item ti-2">|</div>

          <div className="timeline-item ti-3">2024.5.8</div>
          <div className="timeline-item ti-4">|</div>

          <div className="timeline-item ti-5">2025.5.8</div>
          <div className="timeline-item ti-6">|</div>

          <div className="timeline-item ti-7">2025.12.8</div>
          <div></div>
          <div className="timeline-item ti-8">从认识你的第一天...到你接受我的表白</div>
          <div className="timeline-item ti-9">还有你来加拿大找我的那天...</div>
          <div className="timeline-item ti-10">相信是命运让这些日子都以“8”结尾</div>
        </div>
      )
    },
    {
      type: "sequence",
      content: (
        <div className="sequence-box">
          <div className="sequence-item s-1">从2024/3/28到2025/12/8过去了620天</div>
          <div className="sequence-item s-2">从上海到福州769公里</div>
          <div className="sequence-item s-3">从香港到多伦多12542公里</div>
          <div className="sequence-item s-4">我的心已经跨越了那么长的距离也为你跳动了那么长的时间...</div>
          <div className="sequence-item s-5">希望还有下一个620天&下一次万里之外的旅行</div>
        </div>
      ),
    },
    {
      type: "sequence",
      content: (
        <div className="sequence-box">
          <div className="sequence-item s-6">我知道我的不足之处，很感激你能在过去的一年多次给我耐心，我无法告诉你对此我有多感激</div>
          <div className="sequence-item s-7">让我再次恭祝！林佳珉同学，生日快乐！！！</div>
        </div>
      ),
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const touchStartY = useRef(null);
  const scrollLock = useRef(false);

  const showPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const showNext = () => {
    setCurrentIndex((prev) =>
      prev < cards.length - 1 ? prev + 1 : prev
    );
  };

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartY.current == null) return;

    const endY = e.changedTouches[0].clientY;
    const deltaY = endY - touchStartY.current;
    const THRESHOLD = 60;

    if (Math.abs(deltaY) > THRESHOLD) {
      if (deltaY < 0) {
        showNext(); // 向上滑 -> 下一页
      } else {
        showPrev(); // 向下滑 -> 上一页
      }
    }
    touchStartY.current = null;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    if (scrollLock.current) return;

    const deltaY = e.deltaY;
    const THRESHOLD = 20;

    if (deltaY > THRESHOLD) {
      showNext();
    } else if (deltaY < -THRESHOLD) {
      showPrev();
    }

    scrollLock.current = true;
    setTimeout(() => {
      scrollLock.current = false;
    }, 500);
  };

  return (
    <div className="page" onWheel={handleWheel}>
      <div className="app">
        <div
          id="card-container"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {cards.map((card, index) => {
            let positionClass = "";

            if (index === currentIndex) {
              positionClass = "card-front";
            } else if (index === currentIndex + 1) {
              positionClass = "card-next";
            } else if (index > currentIndex + 1) {
              positionClass = "card-behind";
            } else {
              positionClass = "card-hidden";
            }

            return (
              <div
                key={index}
                className={`card ${positionClass}`}
              >
                {card.type === "hero" ? (
                  card.content
                ) : card.type === "timeline" ? (
                  card.content
                ) : card.type === "sequence" ? (
                  card.content
                ) : (
                  <>
                    <h2>{card.title}</h2>
                    <p>{card.text}</p>
                  </>
                )}
              </div>
            );
          })}

          {/* 封面页也可以上下翻，如果你想让封面没有箭头，可以再加条件判断 */}
          <button
            className="arrow arrow-up"
            onClick={showPrev}
            disabled={currentIndex === 0}
          >
            &#9650;
          </button>
          <button
            className="arrow arrow-down"
            onClick={showNext}
            disabled={currentIndex === cards.length - 1}
          >
            &#9660;
          </button>
        </div>

        <div className="controls">
          <span id="page-indicator">
            {currentIndex + 1} / {cards.length}
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;
