import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = path.join(__dirname, '..', 'public', 'images')

async function removeCheckerboard(inputFile, outputFile) {
  console.log(`Processing ${inputFile} -> ${outputFile}`)

  const image = sharp(path.join(imagesDir, inputFile))
  const { width, height, channels } = await image.metadata()

  // Get raw pixel data
  const raw = await image.raw().toBuffer()

  // Create alpha channel buffer
  const rgba = Buffer.alloc(width * height * 4)

  for (let i = 0; i < width * height; i++) {
    const srcIdx = i * channels
    const dstIdx = i * 4

    const r = raw[srcIdx]
    const g = raw[srcIdx + 1]
    const b = raw[srcIdx + 2]

    // Detect checkerboard pattern: alternating light gray (~191-204) and white (~229-255)
    // Also detect near-black backgrounds
    const isLightChecker = r > 180 && g > 180 && b > 180 && 
                           Math.abs(r - g) < 15 && Math.abs(g - b) < 15
    const isDarkChecker = r < 75 && g < 75 && b < 75 && 
                          Math.abs(r - g) < 20 && Math.abs(g - b) < 20

    // For mixed dark/gray checkerboard backgrounds
    const isMidGray = r > 90 && r < 160 && g > 90 && g < 160 && b > 90 && b < 160 &&
                      Math.abs(r - g) < 15 && Math.abs(g - b) < 15

    if (isLightChecker || isDarkChecker || isMidGray) {
      rgba[dstIdx] = r
      rgba[dstIdx + 1] = g
      rgba[dstIdx + 2] = b
      rgba[dstIdx + 3] = 0 // fully transparent
    } else {
      rgba[dstIdx] = r
      rgba[dstIdx + 1] = g
      rgba[dstIdx + 2] = b
      rgba[dstIdx + 3] = 255 // fully opaque
    }
  }

  await sharp(rgba, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(path.join(imagesDir, outputFile))

  console.log(`  Done: ${outputFile}`)
}

async function main() {
  try {
    await removeCheckerboard('pi-logo-long-dark-transparent.png', 'pi-logo-long-dark-clean.png')
    await removeCheckerboard('pi-logo-long-transparent.png', 'pi-logo-long-clean.png')
    console.log('All images processed.')
  } catch (err) {
    console.error('Error:', err)
  }
}

main()
