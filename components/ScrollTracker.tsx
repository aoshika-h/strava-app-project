'use client'
// どこまで見られたか（離脱の位置）を GA4 に送る。layout.tsx に置いていて、全ページで1つだけ動く。画面には何も描かない。
// - section_view: data-ga-section="名前" を付けたブロックが画面に入ったとき、ページを開くたびに1回ずつ送る（section = 名前）。
//   最後に送られたブロックが、その人が離れた位置の目安になる
// - scroll_depth: ページの 25・50・75・90% までスクロールしたとき、1回ずつ送る（percent = 25 など）
// ブロック名は固定の文字列だけ（診断結果や Strava の値は入れない）。ページ内の移動（next/link）でも、ページが変わるたびに数え直す
// 出てくる概念: IntersectionObserver（要素が画面に入ったかをブラウザに教えてもらう仕組み）、usePathname

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gtagEvent } from '@/lib/gtag'

const DEPTHS = [25, 50, 75, 90]

export default function ScrollTracker() {
  const pathname = usePathname()

  useEffect(() => {
    const seenSections = new Set<string>()
    const seenDepths = new Set<number>()

    // ブロックが画面に 40% 以上（大きいブロックは画面の 40% 以上）入ったら「見た」とする
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const name = (entry.target as HTMLElement).dataset.gaSection
          if (!name || seenSections.has(name)) continue
          const visibleShare = entry.intersectionRect.height / Math.min(entry.boundingClientRect.height, window.innerHeight)
          if (entry.isIntersecting && visibleShare >= 0.4) {
            seenSections.add(name)
            gtagEvent('section_view', { section: name })
          }
        }
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    )
    // 表示が落ち着いてから対象を探す（ページの中身はこのあと描かれることがある）
    const timer = setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-ga-section]').forEach((el) => observer.observe(el))
      onScroll()
    }, 300)

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      // 1画面に収まるページは、開いた時点で 100% 見えているので数えない（深さの比較が意味を持たないため）
      if (max <= 0) return
      const percent = ((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100
      for (const d of DEPTHS) {
        if (percent >= d && !seenDepths.has(d)) {
          seenDepths.add(d)
          gtagEvent('scroll_depth', { percent: d })
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      clearTimeout(timer)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  return null
}
