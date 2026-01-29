import claudeIcon from "/chef-claude-icon.png";

export default function Header() {
  return (
    <header className="hsection">
      <img src={claudeIcon} alt="Chef Claude logo" />
      <h1>Chef Claude</h1>
    </header>
  );
}
