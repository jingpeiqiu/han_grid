// 田字格生成器主程序
class TianZiGeGenerator {
    constructor() {
        // A4纸张尺寸 (mm)
        this.A4_WIDTH = 210;
        this.A4_HEIGHT = 297;
        this.MARGIN_HORIZONTAL = 10;   // 左右页边距10mm
        this.MARGIN_VERTICAL = 10;     // 上下页边距10mm
        this.TITLE_HEIGHT = 20;       // 标题区域高度
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateInfo();
        this.updateFontPreview();
        this.detectSystemFonts();
    }

    bindEvents() {
        // 检查所有必需的元素是否存在
        const requiredElements = [
            'generateBtn', 'columns', 'downloadBtn', 'downloadPngBtn'
        ];
        
        for (const id of requiredElements) {
            const element = document.getElementById(id);
            if (!element) {
                console.error(`元素 ${id} 未找到`);
                return;
            }
        }
        
        // 绑定生成按钮事件
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateGrid();
        });

        // 绑定输入框变化事件
        document.getElementById('columns').addEventListener('input', () => {
            this.updateInfo();
        });

        // 绑定字体选择变化事件
        document.getElementById('fontFamily').addEventListener('change', () => {
            this.updateFontPreview();
        });

        // 绑定下载按钮事件
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadSVG();
        });

        // 绑定PNG下载按钮事件
        document.getElementById('downloadPngBtn').addEventListener('click', () => {
            this.downloadPNG();
        });
        
    }

    // 更新信息面板
    updateInfo() {
        const columns = parseInt(document.getElementById('columns').value) || 4;
        
        // 计算可用区域（考虑页边距）
        const availableWidth = this.A4_WIDTH - (2 * this.MARGIN_HORIZONTAL);
        const availableHeight = this.A4_HEIGHT - (2 * this.MARGIN_VERTICAL);
        const gridAreaHeight = availableHeight - this.TITLE_HEIGHT;
        
        // 计算实际田字格大小和行数
        const actualGridSize = availableWidth / columns;
        const rows = Math.max(1, Math.floor(gridAreaHeight / actualGridSize));
        const totalGrids = columns * rows;
        
        // 更新显示
        document.getElementById('columnCount').textContent = columns;
        document.getElementById('rowCount').textContent = rows;
        document.getElementById('totalGrids').textContent = totalGrids;
        document.getElementById('actualGridSize').textContent = `${actualGridSize.toFixed(1)}mm`;
    }

    // 更新字体预览
    updateFontPreview() {
        const fontFamily = document.getElementById('fontFamily').value;
        const preview = document.getElementById('fontPreview');
        
        // 获取跨平台字体堆栈
        const fontStack = this.getFontStack(fontFamily);
        
        // 更新预览文字的字体
        preview.style.fontFamily = fontStack;
        
        // 根据字体选择不同的预览字符
        const previewChars = {
            'Kaiti SC': '楷',
            'Songti SC': '宋',
            'Heiti SC': '黑',
            'PingFang SC': '苹',
            'Xingkai SC': '行',
            'serif': '衬',
            'sans-serif': '无'
        };
        
        preview.textContent = previewChars[fontFamily] || '字';
        
        // 调试信息：测试字体是否可用
        console.log(`字体预览更新: ${fontFamily}`);
        console.log(`字体堆栈: ${fontStack}`);
        
        // 测试字体是否真正可用
        const testElement = document.createElement('div');
        testElement.style.fontFamily = fontStack;
        testElement.style.position = 'absolute';
        testElement.style.visibility = 'hidden';
        testElement.textContent = '测试文字';
        document.body.appendChild(testElement);
        
        const computedFont = window.getComputedStyle(testElement).fontFamily;
        console.log(`实际应用的字体: ${computedFont}`);
        
        document.body.removeChild(testElement);
    }

    // 获取跨平台字体堆栈
    getFontStack(fontType) {
        const fontStacks = {
            'Kaiti SC': '"Kaiti SC", "Kaiti TC", "楷体", "楷體", "SimKai", "serif"',
            'Songti SC': '"Songti SC", "Songti TC", "宋体", "宋體", "SimSun", "serif"',
            'Heiti SC': '"Heiti SC", "Heiti TC", "黑体", "黑體", "SimHei", "sans-serif"',
            'PingFang SC': '"PingFang SC", "PingFang TC", "苹方", "蘋方", "Microsoft YaHei", "微软雅黑", "sans-serif"',
            'Xingkai SC': '"Xingkai SC", "行楷", "serif"',
            'serif': 'serif',
            'sans-serif': 'sans-serif'
        };
        
        return fontStacks[fontType] || fontType;
    }

    // 检测系统字体支持
    detectSystemFonts() {
        const systemInfo = document.getElementById('systemInfo');
        const testFonts = [
            'Kaiti SC', 'Songti SC', 'Heiti SC', 'PingFang SC', 'Xingkai SC',
            'SimKai', 'SimSun', 'SimHei', 'Microsoft YaHei'
        ];
        
        let availableFonts = [];
        let systemType = '未知';
        
        // 检测操作系统
        if (navigator.platform.indexOf('Mac') !== -1) {
            systemType = 'macOS';
        } else if (navigator.platform.indexOf('Win') !== -1) {
            systemType = 'Windows';
        } else if (navigator.platform.indexOf('Linux') !== -1) {
            systemType = 'Linux';
        }
        
        // 检测字体可用性
        testFonts.forEach(font => {
            const testElement = document.createElement('div');
            testElement.style.fontFamily = `"${font}"`;
            testElement.style.position = 'absolute';
            testElement.style.visibility = 'hidden';
            testElement.textContent = '测试文字';
            document.body.appendChild(testElement);
            
            const computedFont = window.getComputedStyle(testElement).fontFamily;
            if (computedFont.includes(font)) {
                availableFonts.push(font);
            }
            
            document.body.removeChild(testElement);
        });
        
        // 更新系统信息显示
        systemInfo.innerHTML = `
            <strong>系统:</strong> ${systemType} | 
            <strong>可用字体:</strong> ${availableFonts.length} 个 | 
            <strong>字体列表:</strong> ${availableFonts.join(', ')}
        `;
        
        console.log(`系统检测: ${systemType}`);
        console.log(`可用字体: ${availableFonts.join(', ')}`);
    }

    // 生成田字格
    generateGrid() {
        const columns = parseInt(document.getElementById('columns').value) || 4;
        const title = document.getElementById('title').value || '田字格练习';
        const characters = document.getElementById('characters').value || '';
        const fontFamily = document.getElementById('fontFamily').value || 'Kaiti SC';
        
        // 调试信息：显示选择的字体
        console.log('选择的字体:', fontFamily);
        
        // 计算尺寸（考虑页边距）
        const availableWidth = this.A4_WIDTH - (2 * this.MARGIN_HORIZONTAL);
        const availableHeight = this.A4_HEIGHT - (2 * this.MARGIN_VERTICAL);
        const gridAreaHeight = availableHeight - this.TITLE_HEIGHT;
        
        const gridSize = availableWidth / columns;
        const rows = Math.max(1, Math.floor(gridAreaHeight / gridSize));
        
        // 生成SVG
        const svg = this.createSVG(columns, rows, gridSize, title, characters, fontFamily);
        
        // 显示SVG
        this.displaySVG(svg);
        
        // 启用下载按钮
        const downloadBtn = document.getElementById('downloadBtn');
        const downloadPngBtn = document.getElementById('downloadPngBtn');
        downloadBtn.disabled = false;
        downloadPngBtn.disabled = false;
        
        // 更新信息
        this.updateInfo();
    }

    // 创建SVG田字格
    createSVG(columns, rows, gridSize, title, characters, fontFamily) {
        const svgWidth = this.A4_WIDTH;
        const svgHeight = this.A4_HEIGHT;
        
        // 创建SVG元素 - 严格按照A4尺寸
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', `${svgWidth}mm`);
        svg.setAttribute('height', `${svgHeight}mm`);
        svg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        svg.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svg.setAttribute('style', 'max-width: 100%; height: auto;');
        
        // 添加标题 - 使用和HTML相同的中文字体
        const titleElement = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        titleElement.setAttribute('x', svgWidth / 2);
        titleElement.setAttribute('y', this.MARGIN_VERTICAL + this.TITLE_HEIGHT / 2);
        titleElement.setAttribute('text-anchor', 'middle');
        titleElement.setAttribute('dominant-baseline', 'middle');
        titleElement.setAttribute('font-size', '12');
        titleElement.setAttribute('font-family', '"PingFang SC", "Hiragino Sans GB", "STHeiti", "华文黑体", "Noto Sans CJK SC", "Source Han Sans CN", "Microsoft YaHei", "微软雅黑", "SimSun", "宋体", sans-serif');
        titleElement.setAttribute('font-weight', 'bold');
        titleElement.setAttribute('fill', '#333');
        titleElement.textContent = title;
        svg.appendChild(titleElement);
        
        // 计算起始位置 - 使用页边距确保田字格不贴边
        const startX = this.MARGIN_HORIZONTAL;  // 10mm左边距
        const startY = this.MARGIN_VERTICAL + this.TITLE_HEIGHT;  // 10mm上边距 + 标题高度
        
        // 绘制田字格 - 确保不超出A4边界
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < columns; col++) {
                const x = startX + col * gridSize;
                const y = startY + row * gridSize;
                
                // 检查是否超出边界
                if (x + gridSize > this.A4_WIDTH - this.MARGIN_HORIZONTAL || 
                    y + gridSize > this.A4_HEIGHT - this.MARGIN_VERTICAL) {
                    continue; // 跳过超出边界的田字格
                }
                
                // 绘制外边框
                const border = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                border.setAttribute('x', x);
                border.setAttribute('y', y);
                border.setAttribute('width', gridSize);
                border.setAttribute('height', gridSize);
                border.setAttribute('fill', 'none');
                border.setAttribute('stroke', '#ccc');
                border.setAttribute('stroke-width', '0.5');
                svg.appendChild(border);
                
                // 绘制十字交叉线（虚线）
                const crossLine1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                crossLine1.setAttribute('x1', x);
                crossLine1.setAttribute('y1', y + gridSize / 2);
                crossLine1.setAttribute('x2', x + gridSize);
                crossLine1.setAttribute('y2', y + gridSize / 2);
                crossLine1.setAttribute('stroke', '#999');
                crossLine1.setAttribute('stroke-width', '0.3');
                crossLine1.setAttribute('stroke-dasharray', '1,1');
                svg.appendChild(crossLine1);
                
                const crossLine2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                crossLine2.setAttribute('x1', x + gridSize / 2);
                crossLine2.setAttribute('y1', y);
                crossLine2.setAttribute('x2', x + gridSize / 2);
                crossLine2.setAttribute('y2', y + gridSize);
                crossLine2.setAttribute('stroke', '#999');
                crossLine2.setAttribute('stroke-width', '0.3');
                crossLine2.setAttribute('stroke-dasharray', '1,1');
                svg.appendChild(crossLine2);
                
                // 填充汉字到田字格中
                const charIndex = row * columns + col;
                if (characters && charIndex < characters.length) {
                    const char = characters[charIndex];
                    if (char.trim()) {  // 确保不是空白字符
                        const charElement = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                        charElement.setAttribute('x', x + gridSize / 2);
                        charElement.setAttribute('y', y + gridSize / 2);
                        charElement.setAttribute('text-anchor', 'middle');
                        charElement.setAttribute('dominant-baseline', 'middle');
                        charElement.setAttribute('font-size', Math.floor(gridSize * 0.6));  // 字体大小为田字格的60%
                        charElement.setAttribute('font-family', this.getFontStack(fontFamily));
                        charElement.setAttribute('fill', '#333');
                        charElement.textContent = char;
                        
                        // 调试信息：显示应用的字体
                        console.log(`田字格 [${row},${col}] 应用字体:`, fontFamily);
                        
                        svg.appendChild(charElement);
                    }
                }
            }
        }
        
        return svg;
    }

    // 显示SVG
    displaySVG(svg) {
        const container = document.getElementById('svgContainer');
        container.innerHTML = '';
        container.appendChild(svg);
    }

    // 下载SVG文件
    downloadSVG() {
        // 直接从容器中获取SVG元素
        const container = document.getElementById('svgContainer');
        const svg = container.querySelector('svg');
        
        if (!svg) {
            alert('请先生成田字格');
            return;
        }
        
        try {
            // 创建SVG字符串
            const svgData = new XMLSerializer().serializeToString(svg);
            
            // 创建Blob
            const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
            
            // 获取标题作为文件名
            const title = document.getElementById('title').value || '田字格练习';
            const fileName = title.replace(/[<>:"/\\|?*]/g, '_'); // 替换非法字符
            
            // 创建下载链接
            const downloadLink = document.createElement('a');
            downloadLink.href = URL.createObjectURL(svgBlob);
            downloadLink.download = `${fileName}.svg`;
            downloadLink.style.display = 'none';
            
            // 添加到页面
            document.body.appendChild(downloadLink);
            
            // 触发下载
            downloadLink.click();
            
            // 清理
            document.body.removeChild(downloadLink);
            
            // 延迟释放URL对象
            setTimeout(() => {
                URL.revokeObjectURL(downloadLink.href);
            }, 100);
            
        } catch (error) {
            alert('下载失败: ' + error.message);
        }
    }

    // 下载PNG文件
    downloadPNG() {
        const container = document.getElementById('svgContainer');
        const svg = container.querySelector('svg');
        
        if (!svg) {
            alert('请先生成田字格');
            return;
        }
        
        try {
            // 获取标题作为文件名
            const title = document.getElementById('title').value || '田字格练习';
            const fileName = title.replace(/[<>:"/\\|?*]/g, '_'); // 替换非法字符
            
            // 创建Canvas元素
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            // 设置Canvas尺寸为A4尺寸（以像素为单位，300dpi）
            const dpi = 300;
            const scale = dpi / 25.4; // 25.4mm = 1英寸
            const canvasWidth = Math.round(this.A4_WIDTH * scale);
            const canvasHeight = Math.round(this.A4_HEIGHT * scale);
            
            canvas.width = canvasWidth;
            canvas.height = canvasHeight;
            
            // 设置白色背景
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvasWidth, canvasHeight);
            
            // 将SVG转换为图片数据
            const svgData = new XMLSerializer().serializeToString(svg);
            const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
            const url = URL.createObjectURL(svgBlob);
            
            const img = new Image();
            img.onload = () => {
                // 绘制图片到Canvas
                ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight);
                
                // 将Canvas转换为PNG
                canvas.toBlob((blob) => {
                    // 创建下载链接
                    const downloadLink = document.createElement('a');
                    downloadLink.href = URL.createObjectURL(blob);
                    downloadLink.download = `${fileName}.png`;
                    downloadLink.style.display = 'none';
                    
                    // 添加到页面并触发下载
                    document.body.appendChild(downloadLink);
                    downloadLink.click();
                    document.body.removeChild(downloadLink);
                    
                    // 清理URL对象
                    URL.revokeObjectURL(url);
                    URL.revokeObjectURL(downloadLink.href);
                }, 'image/png');
            };
            
            img.onerror = () => {
                alert('PNG生成失败：图片加载错误');
                URL.revokeObjectURL(url);
            };
            
            img.src = url;
            
        } catch (error) {
            console.error('PNG下载失败:', error);
            alert('PNG下载失败: ' + error.message);
        }
    }


}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new TianZiGeGenerator();
});
