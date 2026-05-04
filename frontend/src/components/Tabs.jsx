function Tabs({ currentFilter, onFilterChange }) {
  const tabs = [
    { value: 'all', label: 'All', emoji: '📚' },
    { value: 'tutorial', label: 'Tutorials', emoji: '🎓' },
    { value: 'project', label: 'Projects', emoji: '💻' },
    { value: 'lab', label: 'Labs', emoji: '🧪' },
    { value: 'ctf', label: 'CTF', emoji: '🏁' }
  ];
  return (
    <div className="tabs-container">
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.value}
            className={`tab-btn ${currentFilter === tab.value ? 'active' : ''}`}
            onClick={() => onFilterChange(tab.value)}
          >
            {tab.emoji} {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
export default Tabs;