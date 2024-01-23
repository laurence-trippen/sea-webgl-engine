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

  canvas.width = 1024;
  canvas.height = 768;

  gl.viewport(0, 0, 1024, 768);
  gl.clearColor(0, 0, 0, 1);

  const [basicVS, basicFS] = await Promise.all([
    fetchTextFile("/shaders/webgl1/basic.vs"),
    fetchTextFile("/shaders/webgl1/basic.fs"),
  ]);

  const basicShader = new Shader(gl, basicVS!, basicFS!);
  basicShader.bind();

  const vertices = new Float32Array([
    // x y z
     0.0,    0.5,  0.0,
    -0.5,   -0.5,  0.0,
     0.5,   -0.5,  0.0,
  ]);

  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

  const positionAttrib = basicShader.getAttribLocation("a_position");
  console.log("Position Attrib", positionAttrib);

  gl.enableVertexAttribArray(positionAttrib);

  // Tell the attribute how to get data out of positionBuffer (ARRAY_BUFFER)
  const size = 3; // 3 components per iteration
  const type = gl.FLOAT; // the data is 32bit floats
  const normalized = false;
  const stride = 0; // 0 = move forward size * sizeof(type) each iteration to get the next position
  const offset = 0; // start at the beginning of the buffer

  gl.vertexAttribPointer(positionAttrib, size, type, normalized, stride, offset);

  const render = () => {
    gl.clear(gl.COLOR_BUFFER_BIT);

    // Draw here
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    requestAnimationFrame(render);
  }
  render();

};

main().catch(err => console.error("Sea-Engine: Main catched error:", err));
