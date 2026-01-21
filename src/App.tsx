import React, { ChangeEvent, useEffect, useState } from "react";
import "./App.css";

// 타입 정의
interface CheckItem {
    text: string;
    isChecked: boolean;
}

interface DDayData {
    title: string;
    date: string;
    bgImage: string | null;
    memo?: string;
    location?: string;
    goal?: string;
    link?: string;
    checklist?: CheckItem[];
}

interface DDayItem extends DDayData {
    id: number;
}

// D-Day 계산 유틸리티 함수
const calculateDDay = (targetDate: string) => {
    const today = new Date();
    const target = new Date(targetDate);
    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);

    const timeDiff = target.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    if (daysDiff === 0) return "D-Day";
    if (daysDiff > 0) return `D-${daysDiff}`;
    return `D+${Math.abs(daysDiff)}`;
};

// 상세 보기 페이지 컴포넌트
interface DetailPageProps {
    item: DDayItem;
    onBack: () => void;
    onDelete: (id: number) => void;
    onUpdate: (updatedItem: DDayItem) => void;
    onEdit: () => void; // 수정 버튼 클릭 시 실행할 함수
}

const DDayDetailPage: React.FC<DetailPageProps> = ({
    item,
    onBack,
    onDelete,
    onUpdate,
    onEdit,
}) => {
    const dDayText = calculateDDay(item.date);

    const hasContents =
        item.goal ||
        item.location ||
        item.link ||
        (item.checklist && item.checklist.length > 0) ||
        item.memo;

    const getDetailedDate = (dateString: string) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const weekDay = ["일", "월", "화", "수", "목", "금", "토"][date.getDay()];
        return { year, month, day, weekDay };
    };
    const dateInfo = getDetailedDate(item.date);

    const getShortLink = (url: string) => {
        try {
            return new URL(url).hostname;
        } catch {
            return "링크 열기";
        }
    };

    const toggleCheck = (index: number) => {
        if (!item.checklist) return;
        const newChecklist = [...item.checklist];
        newChecklist[index].isChecked = !newChecklist[index].isChecked;
        onUpdate({ ...item, checklist: newChecklist });
    };

    return (
        <div
            className="app-container"
            style={{
                backgroundColor: "#f7f8fa",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <header
                className="app-header"
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 10,
                    backgroundColor: "transparent",
                    padding: "20px",
                }}
            >
                <button
                    className="back-btn"
                    onClick={onBack}
                    style={{
                        backgroundColor: "rgba(255, 255, 255, 0.8)",
                        backdropFilter: "blur(8px)",
                        borderRadius: "50%",
                        width: "40px",
                        height: "40px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                    }}
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#333"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <div className="logo-area center"></div>

                {/* 수정 및 삭제 버튼 그룹 */}
                <div style={{ display: "flex", gap: "10px" }}>
                    <button
                        className="save-btn"
                        onClick={onEdit}
                        style={{
                            backgroundColor: "rgba(255, 255, 255, 0.8)",
                            backdropFilter: "blur(8px)",
                            padding: "8px",
                            borderRadius: "50%",
                            color: "#333",
                            fontSize: "14px",
                            width: "40px",
                            height: "40px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                        }}
                    >
                        {/* 연필 아이콘 */}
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
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button
                        className="save-btn"
                        onClick={() => onDelete(item.id)}
                        style={{
                            backgroundColor: "rgba(255, 255, 255, 0.8)",
                            backdropFilter: "blur(8px)",
                            padding: "8px 16px",
                            borderRadius: "20px",
                            color: "#ff6b6b",
                            fontSize: "14px",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                            fontWeight: "bold",
                        }}
                    >
                        삭제
                    </button>
                </div>
            </header>

            {/* 커버 이미지 영역 */}
            <div
                className={`detail-cover ${!item.bgImage ? "no-image" : ""}`}
                style={{
                    height: "40vh",
                    minHeight: "380px",
                    backgroundImage: item.bgImage ? `url(${item.bgImage})` : undefined,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    borderRadius: "0 0 30px 30px",
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(161, 196, 253, 0.2)",
                    flexShrink: 0,
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 100%)",
                    }}
                ></div>
                {!item.bgImage && (
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            background: "#e3f2fd",
                        }}
                    >
                        <span style={{ fontSize: "80px" }}>📅</span>
                    </div>
                )}
                <div
                    style={{
                        position: "absolute",
                        bottom: "30px",
                        left: "24px",
                        right: "24px",
                        color: "white",
                        textShadow: "0 2px 10px rgba(0,0,0,0.2)",
                    }}
                >
                    <div
                        style={{
                            fontSize: "15px",
                            opacity: 0.9,
                            fontWeight: "600",
                            marginBottom: "4px",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                        }}
                    >
                        <span
                            style={{
                                background: "rgba(255,255,255,0.2)",
                                padding: "2px 8px",
                                borderRadius: "8px",
                                backdropFilter: "blur(4px)",
                            }}
                        >
                            {dateInfo.year}. {dateInfo.month}. {dateInfo.day} ({dateInfo.weekDay})
                        </span>
                    </div>
                    <div
                        style={{
                            fontSize: "28px",
                            fontWeight: "800",
                            lineHeight: "1.3",
                            marginBottom: "8px",
                        }}
                    >
                        {item.title}
                    </div>
                    <div
                        style={{
                            fontSize: "52px",
                            fontWeight: "900",
                            color: "#fff",
                            letterSpacing: "-1px",
                        }}
                    >
                        {dDayText}
                    </div>
                </div>
            </div>

            {/* 상세 정보 컨텐츠 영역 */}
            <div
                className="detail-info-container"
                style={{ padding: "30px 20px 100px", marginTop: "-10px", flex: 1 }}
            >
                <div className="info-grid" style={{ marginBottom: "16px" }}>
                    <div className="info-card center-card">
                        <span className="mini-label">YEAR</span>
                        <span className="big-number">{dateInfo.year}</span>
                    </div>
                    <div className="info-card center-card">
                        <span className="mini-label">MONTH</span>
                        <span className="big-number">{dateInfo.month}</span>
                    </div>
                    <div className="info-card center-card">
                        <span className="mini-label">DAY</span>
                        <span className="big-number">{dateInfo.day}</span>
                    </div>
                </div>

                {!hasContents && (
                    <div className="info-card empty-card">
                        <div style={{ fontSize: "40px", marginBottom: "16px" }}>📝</div>
                        <div
                            style={{
                                fontSize: "16px",
                                fontWeight: "600",
                                color: "#333",
                                marginBottom: "8px",
                            }}
                        >
                            아직 작성된 내용이 없어요
                        </div>
                        <div style={{ fontSize: "14px", color: "#888", lineHeight: "1.5" }}>
                            목표, 장소, 체크리스트를 추가하여
                            <br />이 날을 더 특별하게 준비해보세요!
                        </div>
                    </div>
                )}

                {item.goal && (
                    <div className="info-card highlight-card">
                        <div className="card-header">
                            <span className="card-icon">🎯</span>
                            <span className="card-label">OBJECTIVE</span>
                        </div>
                        <div className="card-body highlight-text">"{item.goal}"</div>
                    </div>
                )}

                {(item.location || item.link) && (
                    <div className="info-grid">
                        {item.location && (
                            <div className="info-card mini-card">
                                <span className="mini-icon">📍</span>
                                <div>
                                    <span className="card-label">LOCATION</span>
                                    <div className="card-body small">{item.location}</div>
                                </div>
                            </div>
                        )}
                        {item.link && (
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="info-card mini-card link-card"
                            >
                                <span className="mini-icon link">🔗</span>
                                <div style={{ overflow: "hidden", width: "100%" }}>
                                    <span className="card-label">LINK</span>
                                    <div className="card-body small link-text">
                                        {getShortLink(item.link)}
                                    </div>
                                </div>
                            </a>
                        )}
                    </div>
                )}

                {item.checklist && item.checklist.length > 0 && (
                    <div className="info-card">
                        <div className="card-header">
                            <span className="card-icon">✅</span>
                            <span className="card-label">CHECKLIST</span>
                        </div>
                        <div className="checklist-container">
                            {item.checklist.map((checkItem, idx) => (
                                <div
                                    key={idx}
                                    className={`checklist-item ${checkItem.isChecked ? "checked" : ""}`}
                                    onClick={() => toggleCheck(idx)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <div className="check-circle">
                                        {checkItem.isChecked && (
                                            <span
                                                style={{
                                                    color: "white",
                                                    fontSize: "12px",
                                                    display: "flex",
                                                    justifyContent: "center",
                                                }}
                                            >
                                                ✔
                                            </span>
                                        )}
                                    </div>
                                    <span
                                        className="check-text"
                                        style={{
                                            textDecoration: checkItem.isChecked
                                                ? "line-through"
                                                : "none",
                                            color: checkItem.isChecked ? "#aaa" : "#444",
                                        }}
                                    >
                                        {checkItem.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {item.memo && (
                    <div className="info-card">
                        <div className="card-header">
                            <span className="card-icon">📝</span>
                            <span className="card-label">MEMO</span>
                        </div>
                        <div className="card-body memo-text">{item.memo}</div>
                    </div>
                )}
            </div>

            <style>{`
                .info-card { background: white; border-radius: 20px; padding: 24px; margin-bottom: 16px; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03); border: 1px solid white; transition: transform 0.2s; }
                .center-card { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px 10px; background-color: #fff; margin-bottom: 0; }
                .mini-label { font-size: 10px; color: #a1c4fd; font-weight: 800; margin-bottom: 4px; letter-spacing: 1px; }
                .big-number { font-size: 20px; font-weight: 800; color: #333; }
                .empty-card { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 40px 20px; background-color: white; border: 2px dashed #eaeaea; box-shadow: none; }
                .highlight-card { background: linear-gradient(135deg, #ffffff 0%, #f0f7ff 100%); border: 1px solid #e1eefd; }
                
                .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 12px; margin-bottom: 16px; }
                
                .mini-card { padding: 16px; margin-bottom: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
                
                .card-header { display: flex; align-items: center; margin-bottom: 12px; }
                .card-label { font-size: 11px; color: #9aa5b1; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; }
                .card-icon { margin-right: 8px; font-size: 18px; }
                
                /* 아이콘 중앙 정렬 스타일 수정 */
                .mini-icon { 
                    width: 36px; height: 36px; 
                    border-radius: 12px; 
                    background-color: #f5f7fa; 
                    display: flex; 
                    justify-content: center; 
                    align-items: center; /* 수직 중앙 정렬 */
                    font-size: 18px; 
                    flex-shrink: 0; /* 찌그러짐 방지 */
                }
                .mini-icon.link { background-color: #e3f2fd; }

                .card-body { font-size: 16px; color: #333; line-height: 1.5; font-weight: 500; word-break: break-all; }
                .highlight-text { font-size: 18px; font-weight: 600; color: #2c3e50; }
                .small { font-size: 14px; }
                .memo-text { white-space: pre-wrap; color: #555; font-size: 15px; }
                .link-card { text-decoration: none; }
                .link-text { color: #a1c4fd; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
                
                .checklist-container { display: flex; flex-direction: column; gap: 10px; }
                .checklist-item { display: flex; alignItems: center; background-color: #f9fafb; padding: 12px 16px; border-radius: 12px; transition: all 0.2s ease; }
                .checklist-item.checked { background-color: #f0f7ff; }
                .check-circle { width: 20px; height: 20px; border-radius: 6px; border: 2px solid #a1c4fd; margin-right: 12px; background-color: white; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
                .checklist-item.checked .check-circle { background-color: #a1c4fd; }
                .check-text { font-size: 15px; color: #444; transition: all 0.2s; }
            `}</style>
        </div>
    );
};

// 정보 입력 및 수정 페이지 컴포넌트
interface FormPageProps {
    onBack: () => void;
    onSave: (data: DDayData) => void;
    initialType?: string;
    initialData?: DDayData; // 수정 시 기존 데이터 전달
}

const DDayFormPage: React.FC<FormPageProps> = ({
    onBack,
    onSave,
    initialType = "",
    initialData,
}) => {
    // 기존 데이터 존재 시 해당 값으로 초기화
    const [title, setTitle] = useState<string>(initialData?.title || initialType || "");
    const [date, setDate] = useState<string>(initialData?.date || "");
    const [bgImage, setBgImage] = useState<string | null>(initialData?.bgImage || null);
    const [memo, setMemo] = useState(initialData?.memo || "");
    const [location, setLocation] = useState(initialData?.location || "");
    const [goal, setGoal] = useState(initialData?.goal || "");
    const [link, setLink] = useState(initialData?.link || "");
    const [checklist, setChecklist] = useState<CheckItem[]>(initialData?.checklist || []);

    const [newCheckItem, setNewCheckItem] = useState("");

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const imageUrl = URL.createObjectURL(file);
            setBgImage(imageUrl);
        }
    };

    const addCheckItem = () => {
        if (newCheckItem.trim()) {
            setChecklist([...checklist, { text: newCheckItem, isChecked: false }]);
            setNewCheckItem("");
        }
    };

    const removeCheckItem = (index: number) => {
        setChecklist(checklist.filter((_, i) => i !== index));
    };

    const handleSave = () => {
        if (!title || !date) {
            alert("제목과 날짜를 입력해주세요!");
            return;
        }
        onSave({ title, date, bgImage, memo, location, goal, link, checklist });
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

            <div className="form-content" style={{ paddingBottom: "100px" }}>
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
                            placeholder="제목 (필수)"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <label className="date-label">날짜 선택 (필수)</label>
                        <input
                            type="date"
                            className="date-input"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            onClick={(e) => (e.target as any).showPicker?.()}
                        />
                    </div>
                    <div
                        style={{ height: "1px", backgroundColor: "#eaeaea", margin: "20px 0" }}
                    ></div>

                    <div className="input-group">
                        <label className="date-label">목표 또는 다짐</label>
                        <input
                            type="text"
                            className="sub-input"
                            placeholder="한 줄 다짐을 입력하세요"
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="date-label">장소</label>
                        <input
                            type="text"
                            className="sub-input"
                            placeholder="장소 정보를 입력하세요"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="date-label">간단 메모</label>
                        <textarea
                            className="sub-textarea"
                            placeholder="메모를 남겨보세요"
                            value={memo}
                            onChange={(e) => setMemo(e.target.value)}
                            rows={3}
                        />
                    </div>

                    <div className="input-group">
                        <label className="date-label">관련 링크</label>
                        <input
                            type="url"
                            className="sub-input"
                            placeholder="https://..."
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="date-label">체크리스트</label>
                        <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
                            <input
                                type="text"
                                className="sub-input"
                                placeholder="준비물 추가"
                                value={newCheckItem}
                                onChange={(e) => setNewCheckItem(e.target.value)}
                                onKeyPress={(e) => e.key === "Enter" && addCheckItem()}
                            />
                            <button
                                onClick={addCheckItem}
                                style={{
                                    padding: "0 15px",
                                    borderRadius: "8px",
                                    background: "#333",
                                    color: "white",
                                    border: "none",
                                    cursor: "pointer",
                                }}
                            >
                                +
                            </button>
                        </div>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {checklist.map((item, index) => (
                                <li
                                    key={index}
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        padding: "8px 12px",
                                        background: "#f5f5f5",
                                        borderRadius: "8px",
                                        marginBottom: "6px",
                                        fontSize: "14px",
                                    }}
                                >
                                    <span>{item.text}</span>
                                    <button
                                        onClick={() => removeCheckItem(index)}
                                        style={{
                                            border: "none",
                                            background: "none",
                                            color: "#ff6b6b",
                                            cursor: "pointer",
                                        }}
                                    >
                                        ✕
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <style>{`
                .sub-input { width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; outline: none; box-sizing: border-box; }
                .sub-input:focus, .sub-textarea:focus { border-color: #a1c4fd; }
                .sub-textarea { width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; outline: none; resize: none; box-sizing: border-box; font-family: inherit; }
            `}</style>
        </div>
    );
};

// 주제 선택 페이지 컴포넌트
interface AddPageProps {
    onBack: () => void;
    onSelectTopic: (title: string) => void;
}

const AddDDayPage: React.FC<AddPageProps> = ({ onBack, onSelectTopic }) => {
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

// 메인 앱 컴포넌트
const DDayApp: React.FC = () => {
    const [page, setPage] = useState<"home" | "select" | "form" | "detail">("home");
    const [selectedTopic, setSelectedTopic] = useState<string>("");
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const [dDayList, setDDayList] = useState<DDayItem[]>(() => {
        const savedData = localStorage.getItem("myDDayList");
        if (savedData) return JSON.parse(savedData);
        return [
            {
                id: 1,
                title: "복복이 생일",
                date: "2025-03-16",
                goal: "맛있는 간식 주기!",
                checklist: [
                    { text: "케이크 주문", isChecked: false },
                    { text: "선물 사기", isChecked: true },
                ],
            },
        ];
    });

    const [isDeleteMode, setIsDeleteMode] = useState<boolean>(false);

    useEffect(() => {
        localStorage.setItem("myDDayList", JSON.stringify(dDayList));
    }, [dDayList]);

    const handleDelete = (id: number) => {
        if (window.confirm("정말 삭제하시겠습니까?")) {
            setDDayList(dDayList.filter((item) => item.id !== id));
            if (page === "detail") setPage("home");
        }
    };

    const handleSaveData = (newData: DDayData) => {
        // 수정 모드: 선택된 ID가 존재하면 해당 항목 업데이트
        if (selectedId !== null) {
            setDDayList((prev) =>
                prev.map((item) => (item.id === selectedId ? { ...item, ...newData } : item)),
            );
            setPage("detail");
        }
        // 추가 모드: 새로운 항목 생성
        else {
            const newId = dDayList.length > 0 ? Math.max(...dDayList.map((d) => d.id)) + 1 : 1;
            const newItem: DDayItem = { id: newId, ...newData };
            setDDayList([...dDayList, newItem]);
            setPage("home");
        }
    };

    // 항목 업데이트 처리 (체크박스 상태 변경 등)
    const handleUpdateData = (updatedItem: DDayItem) => {
        setDDayList(dDayList.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
    };

    // 추가 버튼 클릭 핸들러
    const handleAddClick = () => {
        setSelectedId(null);
        setPage("select");
    };

    const handleTopicSelect = (topicTitle: string) => {
        setSelectedTopic(topicTitle);
        setPage("form");
    };

    // 카드 클릭 핸들러 (상세 보기 이동)
    const handleCardClick = (id: number) => {
        if (isDeleteMode) return;
        setSelectedId(id);
        setPage("detail");
    };

    // 수정 버튼 클릭 핸들러
    const handleEditClick = () => {
        setPage("form");
    };

    if (page === "select") {
        return <AddDDayPage onBack={() => setPage("home")} onSelectTopic={handleTopicSelect} />;
    }

    if (page === "form") {
        const selectedItem = selectedId
            ? dDayList.find((item) => item.id === selectedId)
            : undefined;

        return (
            <DDayFormPage
                onBack={() => (selectedId ? setPage("detail") : setPage("select"))}
                onSave={handleSaveData}
                initialType={selectedTopic}
                initialData={selectedItem}
            />
        );
    }

    if (page === "detail" && selectedId !== null) {
        const selectedItem = dDayList.find((item) => item.id === selectedId);
        if (selectedItem) {
            return (
                <DDayDetailPage
                    item={selectedItem}
                    onBack={() => setPage("home")}
                    onDelete={handleDelete}
                    onUpdate={handleUpdateData}
                    onEdit={handleEditClick}
                />
            );
        }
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
                        <div
                            key={item.id}
                            className="dday-card"
                            onClick={() => handleCardClick(item.id)}
                            style={{ cursor: isDeleteMode ? "default" : "pointer" }}
                        >
                            {isDeleteMode && (
                                <button
                                    className="card-delete-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(item.id);
                                    }}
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
            <button className="fab-add-btn" onClick={handleAddClick}>
                +
            </button>
        </div>
    );
};

export default DDayApp;
