import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas, Image, TDataUrlOptions, filters, PencilBrush } from "fabric";
import { PaintBrushIcon, ArrowPathIcon, MoonIcon, SunIcon, ChevronDoubleUpIcon, LightBulbIcon, SparklesIcon } from "@heroicons/react/24/outline";

interface Props {
  imageData: string;
  onChange: (file: File) => void;
}

function ImageEditor({ imageData, onChange }: Props) {
  const canvasRef = useRef<Canvas | null>(null);
  const imgRef = useRef<Image | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    canvasRef.current?.dispose();
    const canvas = new Canvas("image-editor-canvas");
    canvasRef.current = canvas;
    canvas.on("object:modified", handleImageChange);
    canvas.on("path:created", handleImageChange);
    setImage(imageData);
    canvas.renderAll();
    handleImageChange();

    function handleResize() {
      resizeImage();
      resizeCanvas();
      canvas?.renderAll();
      handleImageChange();
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.dispose();
    };
  }, []);

  const handleImageChange = useCallback(() => {
    const data = canvasRef.current?.toDataURL("image/jpeg" as unknown as TDataUrlOptions) ?? "";
    fetch(data)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], "file.jpeg", { type: "image/jpeg" });
        onChange(file);
      });
  }, [onChange]);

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

  function setImage(dataBase64: string) {
    const canvas = canvasRef.current;
    if (canvas) {
      Image.fromURL(dataBase64).then((img) => {
        imgRef.current = img;
        resizeCanvas();
        canvas.add(img);
        resizeImage();
        resizeCanvas();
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
    const container = containerRef.current;
    const containerWidth = container?.offsetWidth;
    const containerHeight = container?.offsetHeight;

    if (containerWidth && containerHeight) {
      const size = Math.min(containerWidth, containerHeight) * 0.9;
      const img = imgRef.current;

      if (img) {
        const scaleX = size / img.width!;
        const scaleY = size / img.height!;
        const scale = Math.min(scaleX, scaleY);
        img.scale(scale);
        img.set({
          left: 0,
          top: 0,
          selectable: false,
        });
      }
    }
  }

  function resizeCanvas() {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (canvas && img) {
      canvas.setDimensions({
        width: img.getScaledWidth(),
        height: img.getScaledHeight(),
      });
    }
  }

  function resetCanvas() {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (canvas && img) {
      canvas.clear();
      img.filters = [];
      img.applyFilters();
      canvas.add(imgRef.current!);
      canvas.renderAll();
      handleImageChange();
    }
  }

  return (
    <>
      <div ref={containerRef} className="relative flex items-center justify-center h-7/8 w-full">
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
