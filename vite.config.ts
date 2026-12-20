import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Không theo dõi ảnh/nhạc để tránh lỗi EBUSY trên Windows
    watch: { ignored: ['**/src/database/images/**', '**/src/database/audio/**'] },
  },
})
