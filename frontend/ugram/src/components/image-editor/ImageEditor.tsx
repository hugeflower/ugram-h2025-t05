import { useEffect, useRef, useState } from "react";
import { Canvas, Image, TDataUrlOptions, filters, PencilBrush } from "fabric";
import { PaintBrushIcon, ArrowPathIcon, MoonIcon, SunIcon, ChevronDoubleUpIcon, LightBulbIcon, SparklesIcon } from "@heroicons/react/24/outline";

interface Props {
  imageData: string;
  onChange: (file: File) => void;
}

function ImageEditor({ imageData, onChange }: Props) {
  const canvasRef = useRef<Canvas | null>(null);
  const imgRef = useRef<Image | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    canvasRef.current?.dispose();
    const canvas = new Canvas("image-editor-canvas");
    canvas.set({
      backgroundColor: "white",
    });
    canvasRef.current = canvas;

    canvas.on("object:modified", handleImageChange);
    canvas.on("path:created", handleImageChange);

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

  function setDrawingMode() {
    setIsDrawing((prevIsDrawing) => {
      const newIsDrawing = !prevIsDrawing;
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.freeDrawingBrush = new PencilBrush(canvas);
        canvas.freeDrawingBrush.width = 5;
        canvas.freeDrawingBrush.color = "green";
        canvas.isDrawingMode = newIsDrawing;
      }
      return newIsDrawing;
    });
  }

  function addImage(dataBase64: string) {
    const canvas = canvasRef.current;
    if (canvas) {
      Image.fromURL(dataBase64).then((img) => {
        img.scale(getCanvasScale());

        img.set({
          left: (canvas.getWidth() - img.getScaledWidth()) / 2,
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
      const width = container.offsetWidth * 0.75;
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

    const scaleX = canvas.getWidth() / img.width!;
    const scaleY = canvas.getHeight() / img.height!;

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
    <>
      <div id="image-editor-container" className="relative flex items-center justify-center h-7/8 w-full">
        <canvas id="image-editor-canvas" />
      </div>
      <div className="flex flex-row gap-2 md:gap-3 h-1/8">
        <button onClick={() => applyFilter(new filters.Grayscale())}>{<LightBulbIcon className={"size-5 md:size-7 stroke-gray-600 fill-gray-300"} />}</button>
        <button onClick={() => applyFilter(new filters.Brightness({ brightness: 0.1 }))}>{<SunIcon className={"size-5 md:size-7 stroke-orange-300"} />}</button>
        <button onClick={() => applyFilter(new filters.Brightness({ brightness: -0.1 }))}>{<MoonIcon className={"size-5 md:size-7 stroke-teal-600"} />}</button>
        <button onClick={() => applyFilter(new filters.BlendColor({ color: "#B163FF", mode: "add", alpha: 0.3 }))}>
          {<SparklesIcon className={"size-5 md:size-7 stroke-violet-500"} />}
        </button>
        <button onClick={() => applyFilter(new filters.Saturation({ saturation: 0.1 }))}>
          {<ChevronDoubleUpIcon className={"size-5 md:size-7 stroke-orange-600"} />}
        </button>
        <button onClick={() => setDrawingMode()}>{<PaintBrushIcon className={`size-5 md:size-7 stroke-green-600 ${isDrawing && "fill-green-300"}`} />}</button>
        <button onClick={() => resetCanvas()}>{<ArrowPathIcon className={"size-5 md:size-7 stroke-red-700"} />}</button>
      </div>
    </>
  );
}

export { ImageEditor };
