import HexButton from "../../common/components/HexButton/HexButton";
import useTopPage from "./useTopPage";

import './style.scss';
import ProgressView from "./Progress.view";

const TopPageContainer: React.FC = () => {
  const { progress, menu } = useTopPage();

  return (
    <div className="top-page-container">
      <div className="analysis">
        <ProgressView progress={progress} date="05/21" />
        <div className="graph"></div>
      </div>
      <div className="menu">
        {menu.map((item) => (
          <HexButton key={item.id} icon={item.icon} text={item.label}  />
        ))}
      </div>
    </div>
  );
};

export default TopPageContainer;
