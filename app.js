document.addEventListener('DOMContentLoaded', function () {
    const convertBtn = document.getElementById('convert-btn');
    const rgbInput = document.getElementById('rgb-input');
    const hsvOutput = document.getElementById('hsv-output');
    const hexOutput = document.getElementById('hex-output');
    const keymapOutput = document.getElementById('keymap-output');

    function parseRgbInput(input) {
        input = input.trim().replace(/[()]/g, ''); // Remove parentheses

        // HEX with #
        let hexMatch = input.match(/^#?([a-fA-F0-9]{6})$/);
        if (hexMatch) {
            let hex = hexMatch[1];
            return [
                parseInt(hex.slice(0, 2), 16),
                parseInt(hex.slice(2, 4), 16),
                parseInt(hex.slice(4, 6), 16)
            ];
        }

        // Comma or space separated
        let parts = input.split(/[\s,]+/).map(s => s.trim()).filter(Boolean);
        if (parts.length === 3) {
            let rgb = parts.map(v => {
                // Accept both decimal and hex (e.g. 00, FF)
                if (/^[0-9]+$/.test(v)) return parseInt(v, 10);
                if (/^[a-fA-F0-9]{2}$/.test(v)) return parseInt(v, 16);
                return NaN;
            });
            if (rgb.every(x => !isNaN(x) && x >= 0 && x <= 255)) {
                return rgb;
            }
        }

        return null;
    }

    function rgbToHsv(r, g, b) {
        r /= 255; g /= 255; b /= 255;
        let max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, v = max;
        let d = max - min;
        s = max === 0 ? 0 : d / max;
        if (max === min) {
            h = 0;
        } else {
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            v: Math.round(v * 100)
        };
    }

    function toHex(val) {
        return '0x' + val.toString(16).toUpperCase().padStart(2, '0');
    }

    convertBtn.addEventListener('click', function () {
        const rgb = parseRgbInput(rgbInput.value);
        if (!rgb) {
            hsvOutput.textContent = 'Please enter a valid RGB or HEX value.';
            hexOutput.textContent = '';
            keymapOutput.textContent = '';
            return;
        }
        const [r, g, b] = rgb;
        const hsv = rgbToHsv(r, g, b);
        const hue255 = Math.round(hsv.h * 255 / 360);
        const sat255 = Math.round(hsv.s * 255 / 100);
        const val255 = Math.round(hsv.v * 255 / 100);
        hsvOutput.textContent = `Hue: ${hsv.h} degrees\nSat: ${hsv.s}%\nVal: ${hsv.v}%\n(Hue conv to hex: ${hue255})`;
        hexOutput.textContent = `${toHex(hue255)}, ${toHex(sat255)}, ${toHex(val255)}`;
        keymapOutput.textContent = `rgb_matrix_sethsv(${toHex(hue255)}, ${toHex(sat255)}, ${toHex(val255)});\nOR\nrgb_matrix_sethsv_noeeprom(${toHex(hue255)}, ${toHex(sat255)}, ${toHex(val255)});`;
    });

    rgbInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            convertBtn.click();
        }
    });
});