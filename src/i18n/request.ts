import { DEFAULT_LOCALE, LOCALE_COOKIE_NAME, isLocale } from "@/constants"
import { getRequestConfig } from "next-intl/server"
import { cookies } from "next/headers"

export default getRequestConfig(async () => {
  const store = await cookies()
  const cookieLocale = store.get(LOCALE_COOKIE_NAME)?.value
  const locale = cookieLocale && isLocale(cookieLocale) ? cookieLocale : DEFAULT_LOCALE

  return {
    locale,
    messages: (await import(`../translations/${locale}.json`)).default,
  }
})
