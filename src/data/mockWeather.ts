import { City } from '../types/weather';

export const cities: City[] = [
  {
    id: 'beijing',
    name: '北京',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'sunny', highTemp: 32, lowTemp: 22, windLevel: 2, windDirection: 'right' },
      { date: '06/20', dayName: '周四', weatherType: 'sunny', highTemp: 34, lowTemp: 23, windLevel: 1, windDirection: 'left' },
      { date: '06/21', dayName: '周五', weatherType: 'partly-cloudy', highTemp: 31, lowTemp: 22, windLevel: 3, windDirection: 'right' },
      { date: '06/22', dayName: '周六', weatherType: 'cloudy', highTemp: 28, lowTemp: 20, windLevel: 2, windDirection: 'left' },
      { date: '06/23', dayName: '周日', weatherType: 'rainy', highTemp: 25, lowTemp: 18, windLevel: 4, windDirection: 'right' },
      { date: '06/24', dayName: '周一', weatherType: 'rainy', highTemp: 24, lowTemp: 17, windLevel: 3, windDirection: 'left' },
      { date: '06/25', dayName: '周二', weatherType: 'partly-cloudy', highTemp: 27, lowTemp: 19, windLevel: 1, windDirection: 'none' },
    ],
  },
  {
    id: 'shanghai',
    name: '上海',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'rainy', highTemp: 28, lowTemp: 24, windLevel: 3, windDirection: 'left' },
      { date: '06/20', dayName: '周四', weatherType: 'thunderstorm', highTemp: 29, lowTemp: 23, windLevel: 5, windDirection: 'right' },
      { date: '06/21', dayName: '周五', weatherType: 'rainy', highTemp: 27, lowTemp: 22, windLevel: 4, windDirection: 'left' },
      { date: '06/22', dayName: '周六', weatherType: 'cloudy', highTemp: 29, lowTemp: 23, windLevel: 2, windDirection: 'right' },
      { date: '06/23', dayName: '周日', weatherType: 'partly-cloudy', highTemp: 31, lowTemp: 24, windLevel: 2, windDirection: 'left' },
      { date: '06/24', dayName: '周一', weatherType: 'sunny', highTemp: 33, lowTemp: 25, windLevel: 1, windDirection: 'right' },
      { date: '06/25', dayName: '周二', weatherType: 'sunny', highTemp: 34, lowTemp: 26, windLevel: 0, windDirection: 'none' },
    ],
  },
  {
    id: 'guangzhou',
    name: '广州',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'thunderstorm', highTemp: 33, lowTemp: 26, windLevel: 5, windDirection: 'right' },
      { date: '06/20', dayName: '周四', weatherType: 'rainy', highTemp: 32, lowTemp: 25, windLevel: 3, windDirection: 'left' },
      { date: '06/21', dayName: '周五', weatherType: 'rainy', highTemp: 31, lowTemp: 25, windLevel: 2, windDirection: 'right' },
      { date: '06/22', dayName: '周六', weatherType: 'partly-cloudy', highTemp: 33, lowTemp: 26, windLevel: 1, windDirection: 'left' },
      { date: '06/23', dayName: '周日', weatherType: 'sunny', highTemp: 35, lowTemp: 27, windLevel: 2, windDirection: 'right' },
      { date: '06/24', dayName: '周一', weatherType: 'sunny', highTemp: 36, lowTemp: 28, windLevel: 0, windDirection: 'none' },
      { date: '06/25', dayName: '周二', weatherType: 'thunderstorm', highTemp: 34, lowTemp: 27, windLevel: 4, windDirection: 'left' },
    ],
  },
  {
    id: 'chengdu',
    name: '成都',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'cloudy', highTemp: 27, lowTemp: 20, windLevel: 1, windDirection: 'left' },
      { date: '06/20', dayName: '周四', weatherType: 'cloudy', highTemp: 26, lowTemp: 19, windLevel: 1, windDirection: 'right' },
      { date: '06/21', dayName: '周五', weatherType: 'rainy', highTemp: 24, lowTemp: 18, windLevel: 3, windDirection: 'left' },
      { date: '06/22', dayName: '周六', weatherType: 'rainy', highTemp: 23, lowTemp: 17, windLevel: 2, windDirection: 'right' },
      { date: '06/23', dayName: '周日', weatherType: 'partly-cloudy', highTemp: 25, lowTemp: 18, windLevel: 1, windDirection: 'none' },
      { date: '06/24', dayName: '周一', weatherType: 'sunny', highTemp: 28, lowTemp: 19, windLevel: 2, windDirection: 'left' },
      { date: '06/25', dayName: '周二', weatherType: 'partly-cloudy', highTemp: 27, lowTemp: 19, windLevel: 3, windDirection: 'right' },
    ],
  },
  {
    id: 'harbin',
    name: '哈尔滨',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'partly-cloudy', highTemp: 24, lowTemp: 14, windLevel: 3, windDirection: 'right' },
      { date: '06/20', dayName: '周四', weatherType: 'sunny', highTemp: 26, lowTemp: 15, windLevel: 2, windDirection: 'left' },
      { date: '06/21', dayName: '周五', weatherType: 'sunny', highTemp: 27, lowTemp: 16, windLevel: 1, windDirection: 'right' },
      { date: '06/22', dayName: '周六', weatherType: 'cloudy', highTemp: 23, lowTemp: 14, windLevel: 4, windDirection: 'left' },
      { date: '06/23', dayName: '周日', weatherType: 'rainy', highTemp: 20, lowTemp: 12, windLevel: 3, windDirection: 'right' },
      { date: '06/24', dayName: '周一', weatherType: 'snowy', highTemp: 2, lowTemp: -5, windLevel: 2, windDirection: 'left' },
      { date: '06/25', dayName: '周二', weatherType: 'snowy', highTemp: 0, lowTemp: -8, windLevel: 4, windDirection: 'right' },
    ],
  },
];
