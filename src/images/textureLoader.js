import { TextureLoader } from "three";

import {
    dirtImg,
	grassImg,
	glassImg,
	woodImg,
	logImg,
} from './images.js'

const dirtTexture = TextureLoader(dirtImg)
const grassTexture = TextureLoader(grassImg)
const groundTexture = TextureLoader(grassImg)
const glassTexture = TextureLoader(glassImg)
const woodTexture = TextureLoader(woodImg)
const logTexture = TextureLoader(logImg)

export {
    dirtTexture,
    grassTexture,
    groundTexture,
    glassTexture,
    woodTexture,
    logTexture,
}