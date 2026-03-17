import { removeBackground } from '@imgly/background-removal-node';
import fs from 'fs';

async function main() {
    try {
        const inputPath = process.argv[2];
        const outputPath = process.argv[3];
        console.log("Processing", inputPath, "to", outputPath);
        
        const blob = await removeBackground(inputPath);
        const arrayBuffer = await blob.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        fs.writeFileSync(outputPath, buffer);
        console.log("Successfully removed background!");
    } catch (e) {
        console.error("Error:", e);
    }
}
main();
