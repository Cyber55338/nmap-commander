import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect, Polygon, G } from 'react-native-svg';

const Avatar = ({
  size = 200,
  skinTone = '#FFD1A3',
  hairStyle = 'short',
  hairColor = '#2C1810',
  outfit = 'hoodie',
  outfitColor = '#1a1a1a',
  accessory = null,
  level = 1
}) => {

  const scale = size / 200;

  // Hair styles
  const renderHair = () => {
    switch(hairStyle) {
      case 'short':
        return (
          <G>
            <Ellipse cx="100" cy="60" rx="45" ry="35" fill={hairColor} />
          </G>
        );
      case 'long':
        return (
          <G>
            <Ellipse cx="100" cy="60" rx="45" ry="35" fill={hairColor} />
            <Path
              d="M 60 80 Q 50 120 55 150 L 65 148 Q 60 110 65 85 Z"
              fill={hairColor}
            />
            <Path
              d="M 140 80 Q 150 120 145 150 L 135 148 Q 140 110 135 85 Z"
              fill={hairColor}
            />
          </G>
        );
      case 'mohawk':
        return (
          <Path
            d="M 85 50 Q 100 20 115 50 L 110 60 Q 100 45 90 60 Z"
            fill={hairColor}
          />
        );
      default:
        return null;
    }
  };

  // Outfit styles
  const renderOutfit = () => {
    switch(outfit) {
      case 'hoodie':
        return (
          <G>
            {/* Hoodie body */}
            <Path
              d="M 70 140 L 60 180 L 70 220 L 130 220 L 140 180 L 130 140 Z"
              fill={outfitColor}
              stroke="#000"
              strokeWidth="2"
            />
            {/* Hood */}
            <Path
              d="M 60 100 Q 50 110 55 125 L 75 130 L 75 105 Z"
              fill={outfitColor}
              stroke="#000"
              strokeWidth="1.5"
            />
            <Path
              d="M 140 100 Q 150 110 145 125 L 125 130 L 125 105 Z"
              fill={outfitColor}
              stroke="#000"
              strokeWidth="1.5"
            />
            {/* Pocket */}
            <Rect x="85" y="170" width="30" height="25" fill="#333" stroke="#000" strokeWidth="1" />
          </G>
        );
      case 'tshirt':
        return (
          <Path
            d="M 70 140 L 60 160 L 65 220 L 135 220 L 140 160 L 130 140 Z"
            fill={outfitColor}
            stroke="#000"
            strokeWidth="2"
          />
        );
      case 'jacket':
        return (
          <G>
            <Path
              d="M 70 140 L 60 180 L 70 220 L 130 220 L 140 180 L 130 140 Z"
              fill={outfitColor}
              stroke="#000"
              strokeWidth="2"
            />
            {/* Zipper */}
            <Rect x="98" y="145" width="4" height="70" fill="#888" />
            <Circle cx="100" cy="150" r="3" fill="#666" />
          </G>
        );
      default:
        return null;
    }
  };

  // Accessories
  const renderAccessory = () => {
    switch(accessory) {
      case 'glasses':
        return (
          <G>
            <Circle cx="80" cy="95" r="12" fill="none" stroke="#000" strokeWidth="2.5" />
            <Circle cx="120" cy="95" r="12" fill="none" stroke="#000" strokeWidth="2.5" />
            <Path d="M 92 95 L 108 95" stroke="#000" strokeWidth="2.5" />
          </G>
        );
      case 'headphones':
        return (
          <G>
            <Path
              d="M 65 85 Q 60 70 60 60 Q 60 40 100 40 Q 140 40 140 60 Q 140 70 135 85"
              stroke="#1a1a1a"
              strokeWidth="6"
              fill="none"
            />
            <Circle cx="65" cy="90" r="10" fill="#333" stroke="#000" strokeWidth="2" />
            <Circle cx="135" cy="90" r="10" fill="#333" stroke="#000" strokeWidth="2" />
          </G>
        );
      case 'cap':
        return (
          <G>
            <Ellipse cx="100" cy="55" rx="48" ry="15" fill="#c41e3a" />
            <Path d="M 52 55 Q 52 45 100 45 Q 148 45 148 55" fill="#c41e3a" />
            <Path d="M 60 55 L 40 60 L 45 65 L 60 58 Z" fill="#c41e3a" />
          </G>
        );
      default:
        return null;
    }
  };

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 200 230">
        {/* Head */}
        <Circle cx="100" cy="100" r="45" fill={skinTone} stroke="#000" strokeWidth="2" />

        {/* Hair (behind) */}
        {renderHair()}

        {/* Eyes */}
        <Circle cx="85" cy="95" r="5" fill="#000" />
        <Circle cx="115" cy="95" r="5" fill="#000" />

        {/* Nose */}
        <Path d="M 100 100 L 98 110 L 102 110 Z" fill={skinTone} stroke="#000" strokeWidth="1" />

        {/* Mouth */}
        <Path d="M 90 115 Q 100 120 110 115" stroke="#000" strokeWidth="2" fill="none" />

        {/* Neck */}
        <Rect x="88" y="135" width="24" height="15" fill={skinTone} stroke="#000" strokeWidth="1.5" />

        {/* Body/Outfit */}
        {renderOutfit()}

        {/* Accessories (front) */}
        {renderAccessory()}

        {/* Level badge */}
        <G transform="translate(160, 10)">
          <Circle cx="0" cy="0" r="18" fill="#FFD700" stroke="#000" strokeWidth="2" />
          <text
            x="0"
            y="6"
            fontSize="14"
            fontWeight="bold"
            textAnchor="middle"
            fill="#000"
          >
            {level}
          </text>
        </G>
      </Svg>
    </View>
  );
};

export default Avatar;
