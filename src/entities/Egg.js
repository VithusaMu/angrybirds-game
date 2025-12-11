import { matter } from '../globals.js';
import BodyType from '../enums/BodyType.js';
import Circle from './Circle.js';
import { oneInXChance } from '../../lib/Random.js';
import GameEntity from './GameEntity.js';
import BirdType from '../enums/BirdType.js';

/**
 * Egg that the White Bird lays
 */
export default class Egg extends Circle {
    static SPRITE_MEASUREMENTS = [{ x: 668, y: 820, width: 45, height: 57 }];
	static RADIUS = 25;
    static RESTITUTION = 0.1

	constructor(x, y, radius = Egg.RADIUS) {
		super(x, y, radius, {
			density: 0.01,
			restitution: Egg.RESTITUTION,
			collisionFilter: {
				group: -1,
			},
		});
		this.sprites = GameEntity.generateSprites(Egg.SPRITE_MEASUREMENTS);
		this.renderOffset = { x: -22, y: -30 };
	}
}