import {
  allowWindowMessaging,
  onMessage,
  sendMessage,
} from "webext-bridge/content-script"
import { runtime } from "webextension-polyfill"

allowWindowMessaging("pallad")

onMessage("pallad_event", async ({ data }) => {
  return sendMessage("pallad_event", data, "window")
})

onMessage("rpc", async ({ data }) => {
  const { method, ...payload } = data as { method: string; params: any[] }
  const response = await sendMessage(method, payload, "background")
  return response
})

const inject = () => {
  if (typeof document === "undefined") return
  const script = document.createElement("script")
  script.src = runtime.getURL("/rpc.js")
  script.type = "module"
  document.documentElement.appendChild(script)
}

inject()
