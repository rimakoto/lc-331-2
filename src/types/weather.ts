export type WeatherType = 'sunny' | 'cloudy' | 'rainy' | 'thunderstorm' | 'partly-cloudy' | 'snowy';

export type WindDirection = 'left' | 'right' | 'none';

export interface DailyWeather {
  date: string;
  dayName: string;
  weatherType: WeatherType;
  highTemp: number;
  lowTemp: number;
  windLevel: number;
  windDirection: WindDirection;
}

export interface City {
  id: string;
  name: string;
  weather: DailyWeather[];
}

export interface WeatherColors {
  bgFrom: string;
  bgTo: string;
  accent: string;
  text: string;
}
