import { useState, useEffect } from 'react';

import KnifeIcon from '../../assets/icons/icon_knife.png';
import CupIcon from '../../assets/icons/icon_cup.png'

type ChartPoint = {
  month: string;
  calorie: number;
  weight: number;
};

type MenuItem = {
  id: string;
  icon: string;
  label: string;
};

type MealItem = {
  id: string;
  date: string;
  type: string;
  image: string;
};

type TopPageData = {
  progress: number;
  chartData: ChartPoint[];
  menu: MenuItem[];
  meals: MealItem[];
};

const useTopPage = () => {
  const [data, setData] = useState<TopPageData>({
    progress: 0,
    chartData: [],
    menu: [],
    meals: [],
  });

  useEffect(() => {
    const mockedData: TopPageData = {
      progress: 75,

      chartData: [
        { month: '6月', calorie: 100, weight: 98 },
        { month: '7月', calorie: 95, weight: 92 },
        { month: '8月', calorie: 93, weight: 89 },
        { month: '9月', calorie: 90, weight: 87 },
        { month: '10月', calorie: 88, weight: 84 },
        { month: '11月', calorie: 85, weight: 80 },
        { month: '12月', calorie: 82, weight: 78 },
        { month: '1月', calorie: 80, weight: 75 },
        { month: '2月', calorie: 78, weight: 73 },
        { month: '3月', calorie: 76, weight: 70 },
        { month: '4月', calorie: 74, weight: 68 },
        { month: '5月', calorie: 72, weight: 66 },
      ],

      menu: [
        { id: 'morning', icon: KnifeIcon, label: 'Morning' },
        { id: 'lunch', icon: KnifeIcon, label: 'Lunch' },
        { id: 'dinner', icon: KnifeIcon, label: 'Dinner' },
        { id: 'snack', icon: CupIcon, label: 'Snack' },
      ],

      meals: [
        { id: '1', date: '05.21', type: 'Morning', image: '/assets/images/morning1.jpg' },
        { id: '2', date: '05.21', type: 'Lunch', image: '/assets/images/lunch1.jpg' },
        { id: '3', date: '05.21', type: 'Dinner', image: '/assets/images/dinner1.jpg' },
        { id: '4', date: '05.21', type: 'Snack', image: '/assets/images/snack1.jpg' },
        { id: '5', date: '05.20', type: 'Morning', image: '/assets/images/morning2.jpg' },
        { id: '6', date: '05.20', type: 'Lunch', image: '/assets/images/lunch2.jpg' },
        { id: '7', date: '05.20', type: 'Dinner', image: '/assets/images/dinner2.jpg' },
        { id: '8', date: '05.20', type: 'Snack', image: '/assets/images/snack2.jpg' },
      ],
    };

    setData(mockedData);
  }, []);

  return data;
};

export default useTopPage;
