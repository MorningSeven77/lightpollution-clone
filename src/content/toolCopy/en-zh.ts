import type { ToolLocaleCopy } from "./types";

// English strings are the live TDH. Do not edit them here.
export const en: ToolLocaleCopy = {
  home: {
    title: "Light Pollution Map – World Night Lights, Bortle and SQM",
    description:
      "See artificial night lights worldwide. Click any place for an approximate Bortle class and a sky-brightness estimate from satellite night lights.",
    h1: "Light Pollution Map",
  },
  "golden-hour": {
    title: "When Are Golden Hours? Sunrise, Sunset and Blue Hour",
    description: "See sunrise, sunset, golden hour, and blue hour for a date and place, and which way the light falls.",
    h1: "When Are Golden Hours?",
  },
  "clear-sky-map": {
    title: "Clear Sky Map – Historical Clear-Night Climate",
    description:
      "See which months have historically had more clear nights at a place you choose. This is a climate summary from past weather archives.",
    h1: "Clear Sky Map: Historical Clear Nights",
  },
  rankings: {
    title: "Global Light Pollution Rankings by Country | Light Pollution Map",
    description:
      "Compare countries with a simplified conversion of satellite night lights: area-weighted sky brightness, how much brighter the sky is than the darkest row, and the share of land at the darker Bortle classes. These are model figures, not meter readings.",
    h1: "Global Light Pollution Rankings",
  },
  "about-data": {
    title: "About & Data | Light Pollution Map",
    description:
      "How this light pollution map is built, what SQM and Bortle class mean here, and where the satellite and weather data comes from.",
    h1: "About this map and its data",
  },
  "bortle-scale-map": {
    title: "Bortle Scale Map – Classes 1–9 for Any Location",
    description:
      "Find the Bortle class for a place and read what classes 1 through 9 mean. The class on the map is estimated from satellite night lights.",
    h1: "Bortle Scale Map",
  },
  "dark-sky-map": {
    title: "Dark Sky Map – Worldwide Night-Sky Darkness",
    description: "Compare how dark the night sky looks around the world. Open the map, click a place, and read the darkness estimate.",
    h1: "Dark Sky Map",
  },
  "best-places-to-stargaze": {
    title: "Best Places to Stargaze Near You",
    description:
      "Search darker places to stargaze around a town or a point you choose. State maps cover Texas, Colorado, and the other listed states.",
    h1: "Best Places to Stargaze",
  },
  "star-map": {
    title: "Star Map – Live Night Sky Map",
    description: "Look around a live night sky: stars, planets, the Moon, and the Sun for a time and place you choose.",
    h1: "Star Map",
  },
};

// Simplified Chinese TDH stays as published, except the best-places description
// where 地方 was an ungrammatical stand-in for 地点.
export const zh: ToolLocaleCopy = {
  home: {
    title: "光污染地图 – 世界夜间灯光、波特尔等级与 SQM",
    description: "查看全球人工夜间灯光。点击任意地点，得到由卫星夜间灯光换算的近似波特尔等级和天空亮度估计。",
    h1: "光污染地图",
  },
  "golden-hour": {
    title: "黄金时刻是什么时候？日出、日落与蓝调时刻",
    description: "查看某个日期和地点的日出、日落、黄金时刻、蓝调时刻，以及光线从哪边来。",
    h1: "黄金时刻是什么时候？",
  },
  "clear-sky-map": {
    title: "晴夜气候地图 – 历史晴夜比例，不是今晚预报",
    description: "查看你选的地点在哪些月份历史上晴夜更多。这是根据过去天气档案做的气候摘要。",
    h1: "晴夜气候地图：历史晴夜，不是今晚预报",
  },
  rankings: {
    title: "全球国家/地区光污染排行榜 | 光污染地图",
    description:
      "用卫星夜间灯光的简化换算比较各个国家：按面积加权的天空亮度、比最暗一行亮多少，以及较暗波特尔等级所占的陆地比例。这些是模型数字，不是实测读数。",
    h1: "全球光污染排行榜",
  },
  "about-data": {
    title: "关于本站与数据来源 | 光污染地图",
    description: "光污染地图是怎么做出来的、SQM 和波特尔等级在本站代表什么、卫星与天气数据都来自哪里。",
    h1: "关于本站与它的数据",
  },
  "bortle-scale-map": {
    title: "波特尔等级地图 – 1 到 9 级与所在位置",
    description: "查找一个地点的波特尔等级，并阅读 1 到 9 级分别是什么意思。地图上的等级由卫星夜间灯光估计。",
    h1: "波特尔等级地图",
  },
  "dark-sky-map": {
    title: "暗夜地图 – 全球夜空黑暗程度",
    description: "比较世界各地的夜空有多暗。打开地图，点击一个地点，查看黑暗程度的估计。",
    h1: "暗夜地图",
  },
  "best-places-to-stargaze": {
    title: "最佳观星地点 – 查找附近观星点",
    description: "围绕一个城镇或你选的地点，查找更暗的观星地点。州地图覆盖得克萨斯、科罗拉多和其他已列出的州。",
    h1: "最佳观星地点",
  },
  "star-map": {
    title: "星空图 – 实时夜空星图",
    description: "查看实时夜空：按你选的时间和地点显示恒星、行星、月亮和太阳。",
    h1: "星空图",
  },
};
