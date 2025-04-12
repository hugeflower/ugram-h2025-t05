import { useEffect, useRef } from "react";
import { Canvas, Image, TDataUrlOptions, filters } from "fabric";

interface Props {
  imageData: string;
  onChange: (file: File) => void;
}

function ImageEditor({ imageData, onChange }: Props) {
  const canvasRef = useRef<Canvas | null>(null);
  const imgRef = useRef<Image | null>(null);

  useEffect(() => {
    canvasRef.current?.dispose();
    const canvas = new Canvas("image-editor-canvas");
    canvasRef.current = canvas;
    canvas.on("object:modified", handleImageChange);

    addImage(imageData);
    resizeCanvas();
    canvas.renderAll();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);

      canvas.dispose();
    };
  }, [onChange]);

  function handleImageChange() {
    const data = canvasRef.current?.toDataURL("image/jpeg" as unknown as TDataUrlOptions) ?? "";
    fetch(data)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], "File name", { type: "image/png" });
        onChange(file);
      });
  }

  function addImage(dataBase64: string) {
    const canvas = canvasRef.current;
    if (canvas) {
      Image.fromURL(dataBase64).then((img) => {
        img.scale(getCanvasScale());
        img.set({
          left: (canvas.getWidth() - img.getScaledWidth()) / 2, // Center horizontally
          top: (canvas.getHeight() - img.getScaledHeight()) / 2,
          selectable: false,
        });

        imgRef.current = img;
        canvas.add(img);
        canvas.renderAll();
        handleImageChange();
      });
    }
  }

  function applyFilter(filter: filters.BaseFilter<string>) {
    const img = imgRef.current;
    if (img) {
      img.filters.push(filter);
      img.applyFilters();
      canvasRef.current?.renderAll();
      handleImageChange();
    }
  }

  function resizeImage() {
    const img = imgRef.current;
    const canvas = canvasRef.current;

    if (img && canvas) {
      img.scale(getCanvasScale());
      img.set({
        left: (canvas.getWidth() - img.getScaledWidth()) / 2,
        top: (canvas.getHeight() - img.getScaledHeight()) / 2,
        selectable: false,
      });
    }
  }

  const resizeCanvas = () => {
    const container = document.getElementById("image-editor-container");
    if (container && canvasRef.current) {
      const width = container.offsetWidth;
      const height = container.offsetHeight;

      if (canvasRef.current instanceof Canvas) {
        canvasRef.current.setWidth(width);
        canvasRef.current.setHeight(height);
        resizeImage();
        canvasRef.current.renderAll();
      }
    }
  };

  function getCanvasScale(): number {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return 1;
    const canvasWidth = canvas.getWidth();
    const canvasHeight = canvas.getHeight();
    const scaleX = canvasWidth / img.width!;
    const scaleY = canvasHeight / img.height!;

    return Math.min(scaleX, scaleY);
  }

  function resetCanvas() {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (canvas && img) {
      canvas.clear();
      img.filters = [];
      img?.applyFilters();
      canvas.add(imgRef.current!);
      canvas.renderAll();
      handleImageChange();
    }
  }

  return (
    <div id="image-editor-container" className="relative flex flex-col w-full h-full justify-center items-center">
      <canvas id="image-editor-canvas" />
      <div className="controls flex flex-row gap-2">
        <button onClick={() => applyFilter(new filters.Grayscale())}>Grey</button>
        <button onClick={() => applyFilter(new filters.Brightness({ brightness: 0.1 }))}>Bright</button>
        <button onClick={() => applyFilter(new filters.Brightness({ brightness: -0.1 }))}>Dark</button>
        <button onClick={() => applyFilter(new filters.Contrast({ contrast: 0.5 }))}>Contrast</button>
        <button onClick={() => applyFilter(new filters.Invert())}>Invert</button>
        <button onClick={() => resetCanvas()}>Reset</button>
      </div>
    </div>
  );
}

export { ImageEditor };
