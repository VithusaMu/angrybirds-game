import { context, input, matter, world } from '../../globals.js';
import BodyType from '../../enums/BodyType.js';
import Circle from '../Circle.js';
import { oneInXChance } from '../../../lib/Random.js';
import GameEntity from '../GameEntity.js';
import Bird from './Bird.js';
import Input from '../../../lib/Input.js';
import BirdType from '../../enums/BirdType.js';
import Animation from '../../../lib/Animation.js';
import Egg from '../Egg.js';

/**
 * A big, white bird that lays an egg when pressing spacebar
 */
export default class WhiteBird extends Bird {
    static SPRITE_MEASUREMENTS = [
        { x: 410, y: 542, width: 80, height: 93 }, // normal
        { x: 410, y: 353, width: 80, height: 93 }, // egg laying 1
        { x: 410, y: 448, width: 80, height: 93 }, // egg laying 2
        { x: 493, y: 353, width: 85, height: 93 }, // egg laying 3
        { x: 667, y: 752, width: 50, height: 65 }, // shriveled up
    ];
    static RADIUS = 40;
    static SHRIVELLED_RADIUS = 20;

    constructor(x, y) {
        super(x, y, WhiteBird.RADIUS)

        this.sprites = GameEntity.generateSprites(WhiteBird.SPRITE_MEASUREMENTS);
        this.renderOffset = { x: -45, y: -50 };

        this.layingEggAnimation = new Animation([1, 2, 3], 0.1, 1)
        
        this.currentAnimation = null;
        this.isAnimationDone = false;
        this.hasLayedEgg = false;
        this.egg = null;
    }

    update(dt) {
        super.update(dt)
        if (this.currentAnimation) {
            this.currentAnimation.update(dt)

            if (this.isAnimationDone) {
                this.layEgg();
                this.currentAnimation = null
            }
        }

        // start egg laying anim
        if (input.isKeyPressed(Input.KEYS.SPACE) && !this.currentAnimation && !this.hasLayedEgg && !this.isOnSlingshot) {
            this.currentAnimation = this.layingEggAnimation
        }

        //update the egg
        if (this.egg) {
            this.egg.update(dt)
        }
    }


    render() {
        super.render()

        if (this.currentAnimation) {
            this.currentFrame = this.currentAnimation.getCurrentFrame()

            if (this.currentAnimation.isDone()) {
                this.isAnimationDone = true;
            }
        }

        if (this.egg) {
            this.egg.render()
        }
    }

    layEgg() {
        this.hasLayedEgg = true
        this.egg = new Egg(this.body.position.x, this.body.position.y)

        // Change the scale (radius) by half, to 20 radius instead of 40
        matter.Body.scale(this.body, 0.5, 0.5)

        this.radius = WhiteBird.SHRIVELLED_RADIUS

        matter.Body.applyForce(this.body, this.body.position, {
            x: 0.1, 
            y: -1.0
        });

        this.currentFrame = 4;
        this.renderOffset = { x: -25, y: -35 };
    }


}