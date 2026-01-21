import { defineConfig} from 'vite'
import React from '@vitejs/pligin-react'
import tailwind from 'tailwindcss/vite'

// https://vite.dev/comfig/
export default defineConfig({
    plugins: [react(), tailwind()],
})