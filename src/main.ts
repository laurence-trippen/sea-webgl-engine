import fetchTextFile from './engine/core/fetchTextFile';
import Shader from './engine/webgl1/Shader';
import './style.css';

// import glMatrix from "gl-matrix";

const main = async (): Promise<void> => {

  const canvas = document.getElementById("sea-webgl-canvas") as HTMLCanvasElement | null;
  if (!canvas) {
    console.error("Sea-Engine: Couldn't find canvas. Exiting...");
    return;
  }

  const gl = canvas.getContext("webgl");
  if (!gl) {
    console.error("Sea-Engine: Couldn't acquire WebGL 1 Context. Exiting...");
    return;
  }

  gl.clearColor(1, 0, 0, 1);

  const [basicVS, basicFS] = await Promise.all([
    fetchTextFile("/shaders/webgl1/basic.vs"),
    fetchTextFile("/shaders/webgl1/basic.fs"),
  ]);

  const basicShader = new Shader(gl, basicVS!, basicFS!);
  basicShader.bind();

  const render = () => {
    gl.clear(gl.COLOR_BUFFER_BIT);

    // Draw here

    requestAnimationFrame(render);
  }
  render();

};

main().catch(err => console.error("Sea-Engine: Main catched error:", err));
