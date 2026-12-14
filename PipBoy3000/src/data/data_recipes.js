import recipes from './recipes.json';

if (typeof window.GameData === 'undefined') window.GameData = {};
window.GameData.recipes = recipes;
if (typeof Game !== 'undefined') Game.recipes = window.GameData.recipes;
