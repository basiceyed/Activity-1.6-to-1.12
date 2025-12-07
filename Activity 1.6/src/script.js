import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x222222) // Added a dark background

/**
 * Object
 * * Replaced the single cube with a group of objects
 * to create a simple "Slender Man" figure.
 */

// Materials
const suitMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 }) // Black suit
const skinMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff }) // White head
const tieMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 })   // Red tie

// Create a group to hold all the parts
const slenderMan = new THREE.Group()

// Head (Sphere)
const headGeometry = new THREE.SphereGeometry(0.25, 32, 32)
const head = new THREE.Mesh(headGeometry, skinMaterial)
head.position.y = 1.75 // Position it on top of the torso
slenderMan.add(head)

// Torso (Tall Box)
const torsoGeometry = new THREE.BoxGeometry(0.6, 1.5, 0.3)
const torso = new THREE.Mesh(torsoGeometry, suitMaterial)
torso.position.y = 0.75 // Position it in the middle
slenderMan.add(torso)

// Tie (Small, thin box)
const tieGeometry = new THREE.BoxGeometry(0.1, 0.4, 0.05)
const tie = new THREE.Mesh(tieGeometry, tieMaterial)
tie.position.set(0, 1.1, 0.16) // Position it on the front of the torso
slenderMan.add(tie)

// Legs (Thin Cylinders)
const legGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1.5, 32)

const leg1 = new THREE.Mesh(legGeometry, suitMaterial)
leg1.position.set(-0.2, -0.75, 0) // Left leg
slenderMan.add(leg1)

const leg2 = new THREE.Mesh(legGeometry, suitMaterial)
leg2.position.set(0.2, -0.75, 0) // Right leg
slenderMan.add(leg2)

// Arms (Long, thin Cylinders)
const armGeometry = new THREE.CylinderGeometry(0.08, 0.08, 1.8, 32)

const arm1 = new THREE.Mesh(armGeometry, suitMaterial)
arm1.position.set(-0.4, 0.7, 0) // Left arm
arm1.rotation.z = Math.PI * 0.1 // Angle slightly
slenderMan.add(arm1)

const arm2 = new THREE.Mesh(armGeometry, suitMaterial)
arm2.position.set(0.4, 0.7, 0) // Right arm
arm2.rotation.z = -Math.PI * 0.1 // Angle slightly
slenderMan.add(arm2)

// Add the entire figure to the scene
scene.add(slenderMan)


/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix() // Don't forget this!
    
    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

window.addEventListener('dblclick', () =>
{
    const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement

    if(!fullscreenElement)
    {
        if(canvas.requestFullscreen)
        {
            canvas.requestFullscreen()
        }
        else if(canvas.webkitRequestFullscreen)
        {
            canvas.webkitRequestFullscreen()
        }
    }
    else
    {
        if(document.exitFullscreen)
        {
            document.exitFullscreen()
        }
        else if(document.webkitExitFullscreen)
        {
            document.webkitExitFullscreen()
        }
    }
})
        
/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
// Adjusted camera position to see the full figure
camera.position.y = 1 
camera.position.z = 5 
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // Added pixel ratio

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()