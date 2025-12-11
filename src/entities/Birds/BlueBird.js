import { context, input, matter } from '../../globals.js';
import BodyType from '../../enums/BodyType.js';
import Circle from '../Circle.js';
import { oneInXChance } from '../../../lib/Random.js';
import GameEntity from '../GameEntity.js';
import Bird from './Bird.js';
import Input from '../../../lib/Input.js';
import BirdType from '../../enums/BirdType.js';

/**
 * A small, blue bird that spawns two more copies of itself when pressing the space bar.
 */
export default class BlueBird extends Bird {
    static SPRITE_MEASUREMENTS = [{ x: 1, y: 379, width: 32, height: 30 }];
    static RADIUS = 15;

    constructor(x, y) {
        super(x, y, BlueBird.RADIUS)

        this.sprites = GameEntity.generateSprites(BlueBird.SPRITE_MEASUREMENTS);
        this.renderOffset = { x: -17, y: -13 };
        this.birdClones = []
        this.hasDuplicates = false;
    }

    update(dt) {
        super.update(dt)

        // make sure blue bird can't duplicate while waiting in the queue
        if (input.isKeyPressed(Input.KEYS.SPACE) && !this.hasDuplicates && !this.isOnSlingshot) {
            this.duplicate();
        }
    }

    duplicate() {
        this.hasDuplicates = true;
        // Change the xOffset. Left (first bird) has a smaller x, Right (third bird) has a bigger x.
        const xOffsets = [-0.10, 0.10];
        for (let i = 0; i < 2; i++) {
            const newBlueBird = new BlueBird(this.body.position.x, this.body.position.y) 
            matter.Body.setVelocity(newBlueBird.body, { x: this.body.velocity.x, y: this.body.velocity.y})
            matter.Body.applyForce(newBlueBird.body, newBlueBird.body.position, {
                x: xOffsets[i],
                y: 0.0,
            });
            this.birdClones.push(newBlueBird)
        }
    }

    render() {
        super.render()

        // taken from gameentity.js
        this.birdClones.forEach((birdClone) => {
            context.save();
            context.translate(birdClone.body.position.x, birdClone.body.position.y);
            context.rotate(this.body.angle);
            this.sprites[this.currentFrame].render(this.renderOffset.x, this.renderOffset.y);
            context.restore();
        })
    }
}