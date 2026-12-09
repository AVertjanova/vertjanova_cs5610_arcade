import process from 'node:process';
//import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import adapter from '@sveltejs/adapter-node';


export default defineConfig({
plugins: [sveltekit({ adapter: adapter() })]
});

// export default defineConfig({
// 	plugins: [
// 		sveltekit({
// 			adapter: adapter({ fallback: '404.html' }),
// 			paths: {
// 				base: process.argv.includes('dev') ? '' : process.env.BASE_PATH
// 			} 
// 		})
// 	]
// });
