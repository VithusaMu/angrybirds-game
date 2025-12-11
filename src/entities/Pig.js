import Timer from "../../lib/Timer.js";
import BodyType from "../enums/BodyType.js";
import Circle from "./Circle.js";
import GameEntity from "./GameEntity.js";

export default class Pig extends Circle {
	static SPRITE_MEASUREMENTS = [
		{ x: 733, y: 856, width: 48, height: 46 }, // normal
		{ x: 733, y: 904, width: 48, height: 46 }, // dmg 1
		{ x: 987, y: 744, width: 48, height: 46 }, // dmg 2
	];
	static RADIUS = 20;

	/**
	 * A pig that sits smugly in its fortress.
	 * The pig is a dynamic (i.e. non-static) Matter body meaning it is affected
	 * by the world's physics. We've set the density to a value
	 * higher than the block's density so that the pig can knock
	 * blocks over. We've also given the pig a medium restitution
	 * value so that it is somewhat bouncy.
	 *
	 * @see https://brm.io/matter-js/docs/classes/Body.html#property_density
	 * @see https://brm.io/matter-js/docs/classes/Body.html#property_restitution
	 * @see https://brm.io/matter-js/docs/classes/Body.html#property_collisionFilter
	 *
	 * @param {number} x
	 * @param {number} y
	 */
	constructor(x, y) {
		super(x, y, Pig.RADIUS, {
			label: BodyType.Pig,
			density: 0.0015,
			restitution: 0.5,
		});

		this.sprites = GameEntity.generateSprites(Pig.SPRITE_MEASUREMENTS);
		this.renderOffset = { x: -24, y: -23 };
		this.currentFrame = 0
		this.health = 3;
		this.isInvincible = false;
		this.timer = new Timer()
	}

	update(dt) {
		super.update(dt)
		this.timer.update(dt)
	}

	takeDamage() {
		if (!this.isInvincible) {
			// prevent too many collisions from bird to insta kill pig
			this.isInvincible = true

			// wait one second. then set invincible to false
			this.timer.wait(1).then(() => {
				this.isInvincible = false;
			})

			this.health -= 1
			this.currentFrame = 3 - this.health
		}
	}

	isDead() {
		return this.health <= 0
	}


}
