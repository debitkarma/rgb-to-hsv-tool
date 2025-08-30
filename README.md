# RGB to HSV Tool

This project is a simple one-page tool that converts RGB (Red, Green, Blue) color values to HSV (Hue, Saturation, Value) color values. It's meant to make it easy to use the `rgb_matrix_sethsv()` function in QMK. For some reason, in certain contexts, the hsv version works but there's no equivalent rgb version of the function. This solves that problem.

## How to Use

1. Enter your RGB color value in one of the following formats:
  * #8700FF
  * 8700ff
  * 135 0 255
  * (135, 00, 255)
2. Press the "Enter" key or click the "Convert" button.
3. You can copy the 2nd output into the code, or if you need, you can use the 3rd output which includes the function names. Which you should use depends on if you need to write to your eeprom or not. That's going to depend on your `keymap.c` file and your keyboard itself.

## Development Info

I used GitHub Copilot to make this, since I'm a backend developer and have limited time. I really should brush up on JS one of these days, but doing HTML and CSS feels like pulling teeth.