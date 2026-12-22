import shutil

src1 = 'd:/ClineDesktop/Cline/portfolio/portfolio/public/media/projects/tommychongcbd.png'
dst1 = 'd:/ClineDesktop/Cline/portfolio/portfolio/media/projects/screenshot-11.png'

src2 = 'd:/ClineDesktop/Cline/portfolio/portfolio/public/media/projects/cheechandchong.png'
dst2 = 'd:/ClineDesktop/Cline/portfolio/portfolio/media/projects/screenshot-12.png'

try:
    shutil.copy2(src1, dst1)
    print(f'Copied {src1} to {dst1}')
except Exception as e:
    print(f'Error copying tommy: {e}')

try:
    shutil.copy2(src2, dst2)
    print(f'Copied {src2} to {dst2}')
except Exception as e:
    print(f'Error copying cheech: {e}')