"use client";

import { Bot, Sparkles } from "lucide-react";
import { useState } from "react";

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="
        mx-4
        mb-6
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-900
        p-4
        hover:border-[#D4AF37]
        transition-all
        text-left
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
            h-10
            w-10
            rounded-xl
            bg-[#D4AF37]
            flex
            items-center
            justify-center
            "
          >
            <Bot className="text-black" size={20} />
          </div>

          <div>
            <h4 className="font-semibold text-white">
              AI Assistant
            </h4>

            <p className="text-xs text-green-400">
              ● Online
            </p>
          </div>
        </div>
      </button>

      {open && (
        <div
          className="
          fixed
          inset-0
          bg-black/50
          z-50
          "
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="
            absolute
            right-0
            top-0
            h-screen
            w-[420px]
            bg-[#111111]
            border-l
            border-zinc-800
            "
          >
            <div
              className="
              p-6
              border-b
              border-zinc-800
              "
            >
              <div className="flex items-center gap-3">
                <Sparkles
                  size={20}
                  className="text-[#D4AF37]"
                />

                <h2
                  className="
                  text-xl
                  font-bold
                  "
                >
                  AI Assistant
                </h2>
              </div>
            </div>

            <div className="p-6">
              <div
                className="
                rounded-2xl
                bg-zinc-900
                p-4
                "
              >
                Hola César 👋

                <br />
                <br />

                Puedo ayudarte con:

                <ul className="mt-4 space-y-2">
                  <li>• Servicios</li>
                  <li>• Liquidaciones</li>
                  <li>• Empleadas</li>
                  <li>• Choferes</li>
                  <li>• Reportes</li>
                </ul>
              </div>
            </div>

            <div
              className="
              absolute
              bottom-0
              left-0
              right-0
              p-4
              border-t
              border-zinc-800
              "
            >
              <input
                placeholder="Pregúntale algo..."
                className="
                w-full
                rounded-xl
                bg-zinc-900
                border
                border-zinc-800
                px-4
                py-3
                outline-none
                "
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}