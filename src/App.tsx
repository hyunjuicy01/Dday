import { useState } from "react";
import "./App.css";

const DDayFormPage = ({ onBack, onSave, initialType = "" }) => {
    const [title, setTitle] = useState(initialType || "");
    const [date, setDate] = useState("");
    const [bgImage, setBgImage] = useState(null); // 이미지 미리보기용 URL

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const imageUrl = URL.createObjectURL(file);
            setBgImage(imageUrl);
        }
    };

    const handleSave = () => {
        if (!title || !date) {
            alert("제목과 날짜를 입력해주세요!");
            return;
        }
        onSave({ title, date, bgImage });
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <button className="back-btn" onClick={onBack}>
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>

                <div className="logo-area center">
                    <span className="logo-placeholder">My D-day</span>
                </div>

                <button className="save-btn" onClick={handleSave}>
                    저장
                </button>
            </header>

            <div className="form-content">
                <div
                    className="cover-image-area"
                    style={{ backgroundImage: bgImage ? `url(${bgImage})` : "none" }}
                >
                    <label className="photo-icon-btn">
                        <input type="file" accept="image/*" onChange={handleImageChange} hidden />
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                            <circle cx="12" cy="13" r="4"></circle>
                        </svg>
                    </label>
                </div>

                <div className="input-section">
                    <div className="input-group">
                        <input
                            type="text"
                            className="title-input"
                            placeholder="제목을 입력하세요 (예: 생일)"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="date-label">날짜 선택</label>
                        <input
                            type="date"
                            className="date-input"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

const AddDDayPage = ({ onBack, onSelectTopic }) => {
    const topics = [
        { id: "couple", title: "커플", icon: "❤️" },
        { id: "birthday", title: "생일", icon: "🎂" },
        { id: "test", title: "시험/수능", icon: "✏️" },
        { id: "army", title: "전역", icon: "🪖" },
        { id: "travel", title: "여행", icon: "✈️" },
        { id: "baby", title: "만 나이", icon: "👶" },
    ];

    return (
        <div className="app-container">
            <header className="app-header">
                <button className="back-btn" onClick={onBack}>
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <div className="logo-area center">
                    <span className="logo-placeholder">My D-day</span>
                </div>
                <div style={{ width: "40px" }}></div>
            </header>

            <main className="dday-grid">
                {topics.map((topic) => (
                    <button
                        key={topic.id}
                        className="topic-card"
                        onClick={() => onSelectTopic(topic.title)}
                    >
                        <span className="topic-icon">{topic.icon}</span>
                        <span className="topic-title">{topic.title}</span>
                    </button>
                ))}
            </main>

            <div className="footer-action">
                <button className="direct-add-btn" onClick={() => onSelectTopic("")}>
                    직접 설정하기
                </button>
            </div>
        </div>
    );
};

const DDayApp = () => {
    const [page, setPage] = useState("home");
    const [selectedTopic, setSelectedTopic] = useState("");

    const [dDayList, setDDayList] = useState([
        { id: 1, title: "동생 생일", date: "2026-12-25" },
        { id: 2, title: "시험", date: "2025-12-31" },
        { id: 3, title: "여행", date: "2026-01-01" },
    ]);
    const [isDeleteMode, setIsDeleteMode] = useState(false);

    const calculateDDay = (targetDate) => {
        const today = new Date();
        const target = new Date(targetDate);
        today.setHours(0, 0, 0, 0);
        target.setHours(0, 0, 0, 0);
        const timeDiff = target - today;
        const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

        if (daysDiff === 0) return "D-Day";
        if (daysDiff > 0) return `D-${daysDiff}`;
        return `D+${Math.abs(daysDiff)}`;
    };

    const handleDelete = (id) => {
        if (window.confirm("정말 삭제하시겠습니까?")) {
            setDDayList(dDayList.filter((item) => item.id !== id));
        }
    };

    const handleSaveData = (newData) => {
        const newId = dDayList.length > 0 ? Math.max(...dDayList.map((d) => d.id)) + 1 : 1;
        const newItem = {
            id: newId,
            title: newData.title,
            date: newData.date,
        };
        setDDayList([...dDayList, newItem]);
        setPage("home"); // 저장 후 홈으로 이동
    };

    const handleTopicSelect = (topicTitle) => {
        setSelectedTopic(topicTitle);
        setPage("form");
    };

    if (page === "select") {
        return <AddDDayPage onBack={() => setPage("home")} onSelectTopic={handleTopicSelect} />;
    }

    if (page === "form") {
        return (
            <DDayFormPage
                onBack={() => setPage("select")}
                onSave={handleSaveData}
                initialType={selectedTopic}
            />
        );
    }

    return (
        <div className="app-container">
            <header className="app-header">
                <div className="logo-area">
                    <span className="logo-placeholder">My D-day</span>
                </div>
                <button
                    className={`delete-toggle-btn ${isDeleteMode ? "active" : ""}`}
                    onClick={() => setIsDeleteMode(!isDeleteMode)}
                >
                    {isDeleteMode ? "완료" : "삭제"}
                </button>
            </header>

            <main className="dday-grid">
                {dDayList.length > 0 ? (
                    dDayList.map((item) => (
                        <div key={item.id} className="dday-card">
                            {isDeleteMode && (
                                <button
                                    className="card-delete-btn"
                                    onClick={() => handleDelete(item.id)}
                                >
                                    ✕
                                </button>
                            )}
                            <div className="card-content">
                                <h3>{item.title}</h3>
                                <p>{item.date}</p>
                                <span className="dday-count">{calculateDDay(item.date)}</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">
                        <p>등록된 D-day가 없습니다.</p>
                    </div>
                )}
            </main>

            <button className="fab-add-btn" onClick={() => setPage("select")}>
                +
            </button>
        </div>
    );
};

export default DDayApp;
