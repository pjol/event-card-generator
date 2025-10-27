import puppeteer from "puppeteer";
import path from "path";
import fs from "fs";
import "dotenv/config";

const printCards = async () => {
  const eventId = process.argv[2]
  const name = process.argv[3]

  const apiKey = process.env.API_KEY

  if (!apiKey) {
    console.log("Arguments must include api key.")
    return
  }
  if (!eventId) {
    console.log("Arguments must include event id.")
    return
  }

  if (!name) {
    console.log("Arguments must include name to organize cards.")
    return
  }

  const p = path.resolve("./") + "/cards/" + name
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p)
  }

  const baseUrl = process.env.APP_BASE_URL
  console.log(baseUrl)
  const res = await fetch(baseUrl + "/events?event=" + eventId, {
    headers: {"X-Admin-Key": apiKey}
  });
  const codes = await res.json()

  const browser = await puppeteer.launch()
  const page = await browser.newPage()

  for (const n in codes) {
    const code = codes[n].id
    await page.goto("http://localhost:3000/card/" + code, {
      waitUntil: 'networkidle2',
    })

    await page.pdf({
      width: 425,
      height: 550,
      path: p + "/card_" + n + ".pdf"
    })
  }

  await browser.close()
}


await printCards()