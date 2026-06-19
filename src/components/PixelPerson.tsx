import React, { useState, useCallback } from 'react';
import { WeatherType, WindDirection } from '../types/weather';

interface PixelPersonProps {
  weatherType: WeatherType;
  windLevel: number;
  windDirection: WindDirection;
  pixelSize?: number;
}

const Pixel: React.FC<{ x: number; y: number; color: string; size?: number; className?: string }> = ({
  x,
  y,
  color,
  size = 3,
  className = '',
}) => (
  <div
    className={className}
    style={{
      position: 'absolute',
      left: x * size,
      top: y * size,
      width: size,
      height: size,
      backgroundColor: color,
    }}
  />
);

type Mood = 'happy' | 'sad' | 'normal' | 'excited' | 'tired';

const getMood = (weatherType: WeatherType): Mood => {
  switch (weatherType) {
    case 'sunny':
      return 'excited';
    case 'partly-cloudy':
      return 'happy';
    case 'cloudy':
      return 'normal';
    case 'rainy':
      return 'sad';
    case 'thunderstorm':
      return 'tired';
    case 'snowy':
      return 'happy';
    default:
      return 'normal';
  }
};

const getHairAnimation = (windDirection: WindDirection, windLevel: number): string => {
  if (windLevel === 0 || windDirection === 'none') return '';
  const isStrong = windLevel >= 3;
  if (windDirection === 'left') {
    return isStrong ? 'animate-hair-blow-left-strong' : 'animate-hair-blow-left-light';
  }
  return isStrong ? 'animate-hair-blow-right-strong' : 'animate-hair-blow-right-light';
};

const getRaincoatAnimation = (windDirection: WindDirection, windLevel: number): string => {
  if (windLevel < 2 || windDirection === 'none') return '';
  return windDirection === 'left' ? 'animate-raincoat-flap-left' : 'animate-raincoat-flap-right';
};

export const PixelPerson: React.FC<PixelPersonProps> = ({
  weatherType,
  windLevel,
  windDirection,
  pixelSize = 3,
}) => {
  const [isHopping, setIsHopping] = useState(false);
  const [hopKey, setHopKey] = useState(0);
  const mood = getMood(weatherType);
  const p = pixelSize;

  const handleClick = useCallback(() => {
    if (!isHopping) {
      setIsHopping(true);
      setHopKey(k => k + 1);
      setTimeout(() => setIsHopping(false), 400);
    }
  }, [isHopping]);

  const hairAnim = getHairAnimation(windDirection, windLevel);
  const raincoatAnim = getRaincoatAnimation(windDirection, windLevel);

  const skin = '#ffcc99';
  const skinDark = '#e6a87a';
  const hairColor = '#4a3728';
  const hairHighlight = '#6b4f3a';
  const shirt = '#4a90d9';
  const shirtDark = '#2c5f8a';
  const pants = '#2d3748';
  const pantsDark = '#1a202c';
  const shoes = '#1a1a1a';
  const shoeWhite = '#f0f0f0';

  const sunglasses = '#1a1a1a';
  const sunglassesShine = '#63b3ed';
  const raincoat = '#f6ad55';
  const raincoatDark = '#dd6b20';
  const raincoatButton = '#faf089';
  const scarf = '#e53e3e';
  const scarfDark = '#c53030';
  const scarfEnd = '#fc8181';

  const GRID_W = 12;
  const GRID_H = 20;

  const renderFace = () => {
    const pixels: { x: number; y: number; color: string; key: string }[] = [];

    const eyeY = 7;
    const mouthY = 10;
    const leftEyeX = 4;
    const rightEyeX = 7;

    if (mood === 'excited') {
      pixels.push({ x: leftEyeX, y: eyeY, color: '#1a1a1a', key: 'le1' });
      pixels.push({ x: leftEyeX + 1, y: eyeY, color: '#1a1a1a', key: 'le2' });
      pixels.push({ x: rightEyeX, y: eyeY, color: '#1a1a1a', key: 're1' });
      pixels.push({ x: rightEyeX + 1, y: eyeY, color: '#1a1a1a', key: 're2' });
      pixels.push({ x: leftEyeX - 1, y: eyeY - 1, color: '#fff', key: 'lesh1' });
      pixels.push({ x: rightEyeX + 2, y: eyeY - 1, color: '#fff', key: 'resh1' });
      pixels.push({ x: 4, y: mouthY, color: '#c53030', key: 'm1' });
      pixels.push({ x: 5, y: mouthY + 1, color: '#c53030', key: 'm2' });
      pixels.push({ x: 6, y: mouthY + 1, color: '#c53030', key: 'm3' });
      pixels.push({ x: 7, y: mouthY, color: '#c53030', key: 'm4' });
    } else if (mood === 'happy') {
      pixels.push({ x: leftEyeX, y: eyeY, color: '#1a1a1a', key: 'le1' });
      pixels.push({ x: rightEyeX, y: eyeY, color: '#1a1a1a', key: 're1' });
      pixels.push({ x: 4, y: mouthY, color: '#c53030', key: 'm1' });
      pixels.push({ x: 5, y: mouthY, color: '#c53030', key: 'm2' });
      pixels.push({ x: 6, y: mouthY, color: '#c53030', key: 'm3' });
      pixels.push({ x: 7, y: mouthY, color: '#c53030', key: 'm4' });
    } else if (mood === 'sad') {
      pixels.push({ x: leftEyeX, y: eyeY + 1, color: '#1a1a1a', key: 'le1' });
      pixels.push({ x: rightEyeX, y: eyeY + 1, color: '#1a1a1a', key: 're1' });
      pixels.push({ x: leftEyeX - 1, y: eyeY - 1, color: '#1a1a1a', key: 'lb1' });
      pixels.push({ x: leftEyeX, y: eyeY, color: '#1a1a1a', key: 'lb2' });
      pixels.push({ x: rightEyeX + 1, y: eyeY - 1, color: '#1a1a1a', key: 'rb1' });
      pixels.push({ x: rightEyeX, y: eyeY, color: '#1a1a1a', key: 'rb2' });
      pixels.push({ x: 4, y: mouthY + 1, color: '#c53030', key: 'm1' });
      pixels.push({ x: 5, y: mouthY, color: '#c53030', key: 'm2' });
      pixels.push({ x: 6, y: mouthY, color: '#c53030', key: 'm3' });
      pixels.push({ x: 7, y: mouthY + 1, color: '#c53030', key: 'm4' });
    } else if (mood === 'tired') {
      pixels.push({ x: leftEyeX, y: eyeY + 1, color: '#1a1a1a', key: 'le1' });
      pixels.push({ x: leftEyeX + 1, y: eyeY + 1, color: '#1a1a1a', key: 'le2' });
      pixels.push({ x: rightEyeX, y: eyeY + 1, color: '#1a1a1a', key: 're1' });
      pixels.push({ x: rightEyeX + 1, y: eyeY + 1, color: '#1a1a1a', key: 're2' });
      pixels.push({ x: leftEyeX - 1, y: eyeY, color: skinDark, key: 'lb1' });
      pixels.push({ x: leftEyeX, y: eyeY, color: skinDark, key: 'lb2' });
      pixels.push({ x: leftEyeX + 1, y: eyeY, color: skinDark, key: 'lb3' });
      pixels.push({ x: rightEyeX, y: eyeY, color: skinDark, key: 'rb1' });
      pixels.push({ x: rightEyeX + 1, y: eyeY, color: skinDark, key: 'rb2' });
      pixels.push({ x: rightEyeX + 2, y: eyeY, color: skinDark, key: 'rb3' });
      pixels.push({ x: 4, y: mouthY + 1, color: '#c53030', key: 'm1' });
      pixels.push({ x: 5, y: mouthY + 1, color: '#c53030', key: 'm2' });
      pixels.push({ x: 6, y: mouthY + 1, color: '#c53030', key: 'm3' });
      pixels.push({ x: 7, y: mouthY + 1, color: '#c53030', key: 'm4' });
    } else {
      pixels.push({ x: leftEyeX, y: eyeY, color: '#1a1a1a', key: 'le1' });
      pixels.push({ x: rightEyeX, y: eyeY, color: '#1a1a1a', key: 're1' });
      pixels.push({ x: 5, y: mouthY, color: '#c53030', key: 'm1' });
      pixels.push({ x: 6, y: mouthY, color: '#c53030', key: 'm2' });
    }

    return pixels.map(px => (
      <Pixel key={px.key} x={px.x} y={px.y} color={px.color} size={p} />
    ));
  };

  const renderHead = () => {
    const elements: React.ReactElement[] = [];
    const headPixels = [
      [4, 3], [5, 3], [6, 3], [7, 3],
      [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4],
      [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5],
      [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6],
      [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7],
      [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8],
      [3, 9], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9],
      [3, 10], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10],
      [3, 11], [4, 11], [5, 11], [6, 11], [7, 11], [8, 11],
      [4, 12], [5, 12], [6, 12], [7, 12],
    ];

    headPixels.forEach(([x, y], i) => {
      elements.push(<Pixel key={`head-${i}`} x={x} y={y} color={skin} size={p} />);
    });

    const hairPixels = [
      [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2],
      [2, 3], [3, 3], [8, 3], [9, 3],
      [2, 4], [9, 4],
      [2, 5],
    ];

    const hairHighlightPixels = [
      [4, 2], [5, 2],
    ];

    const hairGroup = (
      <div key="hair-group" className={`absolute top-0 left-0 ${hairAnim}`} style={{ width: GRID_W * p, height: GRID_H * p }}>
        {hairPixels.map(([x, y], i) => (
          <Pixel key={`hair-${i}`} x={x} y={y} color={hairColor} size={p} />
        ))}
        {hairHighlightPixels.map(([x, y], i) => (
          <Pixel key={`hair-hl-${i}`} x={x} y={y} color={hairHighlight} size={p} />
        ))}
      </div>
    );
    elements.push(hairGroup);

    return elements;
  };

  const renderSunglasses = () => {
    if (weatherType !== 'sunny') return null;
    const glassesPixels = [
      [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6],
      [2, 7], [5, 7], [6, 7], [9, 7],
      [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8],
    ];
    const shinePixels = [
      [3, 7], [7, 7],
    ];
    return (
      <>
        {glassesPixels.map(([x, y], i) => (
          <Pixel key={`sg-${i}`} x={x} y={y} color={sunglasses} size={p} />
        ))}
        {shinePixels.map(([x, y], i) => (
          <Pixel key={`sgs-${i}`} x={x} y={y} color={sunglassesShine} size={p} />
        ))}
      </>
    );
  };

  const renderScarf = () => {
    if (weatherType !== 'snowy') return null;
    const scarfPixels = [
      [2, 12], [3, 12], [4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12],
      [2, 13], [3, 13], [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13],
    ];
    const scarfDarkPixels = [
      [2, 12], [9, 12],
      [2, 13], [9, 13],
    ];
    const hangingPixels = [
      [8, 14], [8, 15], [8, 16],
      [9, 14], [9, 15],
    ];
    const hangingEndPixels = [
      [7, 17], [8, 17], [9, 17], [10, 17],
      [7, 18], [10, 18],
    ];
    return (
      <>
        {scarfPixels.map(([x, y], i) => (
          <Pixel key={`sc-${i}`} x={x} y={y} color={scarf} size={p} />
        ))}
        {scarfDarkPixels.map(([x, y], i) => (
          <Pixel key={`scd-${i}`} x={x} y={y} color={scarfDark} size={p} />
        ))}
        {hangingPixels.map(([x, y], i) => (
          <Pixel key={`sch-${i}`} x={x} y={y} color={scarf} size={p} />
        ))}
        {hangingEndPixels.map(([x, y], i) => (
          <Pixel key={`sce-${i}`} x={x} y={y} color={scarfEnd} size={p} />
        ))}
      </>
    );
  };

  const renderBody = () => {
    const elements: React.ReactElement[] = [];

    const isRainy = weatherType === 'rainy' || weatherType === 'thunderstorm';
    const isSnowy = weatherType === 'snowy';

    const bodyTop = isSnowy ? 14 : 13;
    const bodyBottom = 16;

    if (isRainy) {
      const raincoatPixels = [
        [2, 13], [3, 13], [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13],
        [1, 14], [2, 14], [3, 14], [4, 14], [5, 14], [6, 14], [7, 14], [8, 14], [9, 14], [10, 14],
        [1, 15], [2, 15], [3, 15], [4, 15], [5, 15], [6, 15], [7, 15], [8, 15], [9, 15], [10, 15],
        [1, 16], [2, 16], [3, 16], [4, 16], [5, 16], [6, 16], [7, 16], [8, 16], [9, 16], [10, 16],
        [1, 17], [2, 17], [3, 17], [8, 17], [9, 17], [10, 17],
      ];
      const raincoatDarkPixels = [
        [1, 14], [10, 14],
        [1, 15], [10, 15],
        [1, 16], [10, 16],
        [1, 17], [10, 17],
      ];
      const buttonPixels = [
        [5, 15], [6, 15],
        [5, 17], [6, 17],
      ];
      const hoodPixels = [
        [2, 12], [3, 12], [8, 12], [9, 12],
      ];

      const coatGroup = (
        <div key="raincoat-group" className={`absolute top-0 left-0 ${raincoatAnim}`} style={{ width: GRID_W * p, height: GRID_H * p }}>
          {raincoatPixels.map(([x, y], i) => (
            <Pixel key={`rc-${i}`} x={x} y={y} color={raincoat} size={p} />
          ))}
          {raincoatDarkPixels.map(([x, y], i) => (
            <Pixel key={`rcd-${i}`} x={x} y={y} color={raincoatDark} size={p} />
          ))}
          {buttonPixels.map(([x, y], i) => (
            <Pixel key={`rcb-${i}`} x={x} y={y} color={raincoatButton} size={p} />
          ))}
          {hoodPixels.map(([x, y], i) => (
            <Pixel key={`rch-${i}`} x={x} y={y} color={raincoat} size={p} />
          ))}
        </div>
      );
      elements.push(coatGroup);
    } else {
      const shirtPixels: number[][] = [];
      const shirtDarkPixels: number[][] = [];

      for (let y = bodyTop; y <= bodyBottom; y++) {
        for (let x = 3; x <= 8; x++) {
          shirtPixels.push([x, y]);
        }
      }
      for (let y = bodyTop; y <= bodyBottom; y++) {
        shirtDarkPixels.push([3, y]);
        shirtDarkPixels.push([8, y]);
      }

      shirtPixels.forEach(([x, y], i) => {
        elements.push(<Pixel key={`shirt-${i}`} x={x} y={y} color={shirt} size={p} />);
      });
      shirtDarkPixels.forEach(([x, y], i) => {
        elements.push(<Pixel key={`shirtd-${i}`} x={x} y={y} color={shirtDark} size={p} />);
      });
    }

    return elements;
  };

  const renderArms = () => {
    const elements: React.ReactElement[] = [];
    const isRainy = weatherType === 'rainy' || weatherType === 'thunderstorm';
    const isSnowy = weatherType === 'snowy';

    const sleeveColor = isRainy ? raincoat : (isSnowy ? '#a0aec0' : shirt);
    const sleeveDarkColor = isRainy ? raincoatDark : (isSnowy ? '#718096' : shirtDark);
    const armTop = isSnowy ? 14 : 13;
    const skinArmY1 = isRainy ? 18 : 17;
    const skinArmY2 = isRainy ? 18 : 17;

    const leftArm = [
      [2, armTop], [2, armTop + 1], [2, armTop + 2], [2, armTop + 3],
      [1, armTop + 1], [1, armTop + 2], [1, armTop + 3],
    ];
    const leftArmDark = [
      [1, armTop + 1], [1, armTop + 2], [1, armTop + 3],
    ];
    const leftHand = [
      [1, skinArmY1], [2, skinArmY2],
    ];

    const rightArm = [
      [9, armTop], [9, armTop + 1], [9, armTop + 2], [9, armTop + 3],
      [10, armTop + 1], [10, armTop + 2], [10, armTop + 3],
    ];
    const rightArmDark = [
      [10, armTop + 1], [10, armTop + 2], [10, armTop + 3],
    ];
    const rightHand = [
      [10, skinArmY1], [9, skinArmY2],
    ];

    leftArm.forEach(([x, y], i) => {
      elements.push(<Pixel key={`la-${i}`} x={x} y={y} color={sleeveColor} size={p} />);
    });
    leftArmDark.forEach(([x, y], i) => {
      elements.push(<Pixel key={`lad-${i}`} x={x} y={y} color={sleeveDarkColor} size={p} />);
    });
    leftHand.forEach(([x, y], i) => {
      elements.push(<Pixel key={`lh-${i}`} x={x} y={y} color={skin} size={p} />);
    });

    rightArm.forEach(([x, y], i) => {
      elements.push(<Pixel key={`ra-${i}`} x={x} y={y} color={sleeveColor} size={p} />);
    });
    rightArmDark.forEach(([x, y], i) => {
      elements.push(<Pixel key={`rad-${i}`} x={x} y={y} color={sleeveDarkColor} size={p} />);
    });
    rightHand.forEach(([x, y], i) => {
      elements.push(<Pixel key={`rh-${i}`} x={x} y={y} color={skin} size={p} />);
    });

    return elements;
  };

  const renderLegs = () => {
    const elements: React.ReactElement[] = [];
    const isRainy = weatherType === 'rainy' || weatherType === 'thunderstorm';
    const pantsTop = isRainy ? 18 : 17;
    const pantsBottom = 19;

    for (let y = pantsTop; y <= pantsBottom; y++) {
      elements.push(<Pixel key={`lp1-${y}`} x={4} y={y} color={pants} size={p} />);
      elements.push(<Pixel key={`lp2-${y}`} x={5} y={y} color={pants} size={p} />);
      elements.push(<Pixel key={`rp1-${y}`} x={6} y={y} color={pants} size={p} />);
      elements.push(<Pixel key={`rp2-${y}`} x={7} y={y} color={pants} size={p} />);
    }

    elements.push(<Pixel key="ld-1" x={4} y={pantsBottom} color={pantsDark} size={p} />);
    elements.push(<Pixel key="ld-2" x={7} y={pantsBottom} color={pantsDark} size={p} />);

    elements.push(<Pixel key="shoe-l1" x={3} y={20} color={shoes} size={p} />);
    elements.push(<Pixel key="shoe-l2" x={4} y={20} color={shoes} size={p} />);
    elements.push(<Pixel key="shoe-l3" x={5} y={20} color={shoes} size={p} />);
    elements.push(<Pixel key="shoe-r1" x={6} y={20} color={shoes} size={p} />);
    elements.push(<Pixel key="shoe-r2" x={7} y={20} color={shoes} size={p} />);
    elements.push(<Pixel key="shoe-r3" x={8} y={20} color={shoes} size={p} />);

    elements.push(<Pixel key="shoe-hl1" x={4} y={20} color={shoeWhite} size={p} />);
    elements.push(<Pixel key="shoe-hr1" x={7} y={20} color={shoeWhite} size={p} />);

    return elements;
  };

  const renderSnowParticles = () => {
    if (weatherType !== 'snowy') return null;
    const snowflakes = [
      { x: 0, y: 2, delay: 0 },
      { x: 11, y: 5, delay: 0.5 },
      { x: 1, y: 9, delay: 1 },
      { x: 10, y: 12, delay: 1.5 },
    ];
    return snowflakes.map((s, i) => (
      <div
        key={`snow-${i}`}
        className="absolute animate-snow-float"
        style={{
          left: s.x * p,
          top: s.y * p,
          width: p,
          height: p,
          backgroundColor: '#ffffff',
          animationDelay: `${s.delay}s`,
        }}
      />
    ));
  };

  const renderRainDrops = () => {
    if (weatherType !== 'rainy' && weatherType !== 'thunderstorm') return null;
    const drops = [
      { x: 0, y: 4, delay: 0 },
      { x: 11, y: 7, delay: 0.3 },
      { x: 0, y: 11, delay: 0.6 },
      { x: 11, y: 14, delay: 0.9 },
    ];
    return drops.map((d, i) => (
      <div
        key={`drop-${i}`}
        className="absolute animate-rain-drop"
        style={{
          left: d.x * p,
          top: d.y * p,
          animationDelay: `${d.delay}s`,
        }}
      >
        <Pixel x={0} y={0} color="#63b3ed" size={p} />
        <Pixel x={0} y={1} color="#4299e1" size={p} />
      </div>
    ));
  };

  return (
    <div
      className={`relative cursor-pointer select-none ${isHopping ? 'animate-person-hop' : ''}`}
      style={{
        width: GRID_W * p,
        height: (GRID_H + 1) * p,
      }}
      onClick={handleClick}
      key={hopKey}
    >
      {renderHead()}
      {renderFace()}
      {renderSunglasses()}
      {renderScarf()}
      {renderBody()}
      {renderArms()}
      {renderLegs()}
      {renderSnowParticles()}
      {renderRainDrops()}
    </div>
  );
};

export default PixelPerson;
