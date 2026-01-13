
import React from 'react';
import { CharacterId } from './types';

// 立绘建议使用透明背景的 PNG 格式
export const CHARACTER_PROFILES = {
  [CharacterId.WenFu]: {
    name: '温福',
    title: '辩论队队长',
    major: '应用数学',
    color: '#1E3A8A',
    description: '沉稳理性，逻辑严丝合缝，像是行走的代码。',
    portrait: '/characters/wenfu.png'
  },
  [CharacterId.SongYu]: {
    name: '颂宇',
    title: '活力学弟',
    major: '体育科学',
    color: '#EA580C',
    description: '热血直球，永远充满干劲，像夏日的烈阳。',
    portrait: '/characters/songyu.png'
  },
  [CharacterId.LaoGe]: {
    name: '牢歌',
    title: '辩论主力',
    major: '工商管理',
    color: '#DC2626',
    description: '火辣嚣张却极其护短，辩论台上的红玫瑰。',
    portrait: '/characters/laoge.png'
  },
  [CharacterId.YiChen]: {
    name: '一宸',
    title: '现任教练',
    major: '已毕业',
    color: '#7C3AED',
    description: '深不可测的传奇学长，擅长用玄学解构逻辑。',
    portrait: '/characters/yichen.png'
  }
};

export const BACKGROUNDS = {
  CAMPUS_GATE: '/backgrounds/campus_gate.jpg',
  FB_BUILDING: '/backgrounds/fb_building.jpg',
  LIBRARY: '/backgrounds/library.jpg',
  CANTEEN: '/backgrounds/fb_building.jpg',
  ROOFTOP: '/backgrounds/tea_room.jpg',
  TEA_ROOM: '/backgrounds/tea_room.jpg',
  COURT: '/backgrounds/court.jpg'
};
