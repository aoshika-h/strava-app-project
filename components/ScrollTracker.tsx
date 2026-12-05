'use client'
// どこまで見られたか（離脱の位置）を GA4 に送る。layout.tsx に置いていて、全ページで1つだけ動く。画面には何も描かない。
// - section_view: data-ga-section="名前" を付けたブロックが画面に入ったとき、ページを開くたびに1回ずつ送る（section = 名前）。
//   最後に送られたブロックが、その人が離れた位置の目安になる。予想を選んだあとに出る期間ボタンのように、
//   後から現れるブロックも拾う（MutationObserver でページの中身の変化を見て、新しいブロックを監視に加える）
// - scroll_depth: スクロールできる距離のうち 25・50・75・90% まで進んだとき、1回ずつ送る（percent = 25 など）。
//   ほぼ1画面に収まるページ（スクロールできる距離が画面の高さの 1/4 未満）では送らない
// ブロック名は固定の文字列だけ（診断結果や Strava の値は入れない）。ページ内の移動（next/link）でも、ページが変わるたびに数え直す
// 出てくる概念: IntersectionObserver（要素が画面に入ったかをブラウザに教えてもらう仕組み）、MutationObserver、usePathname

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gtagEvent } from '@/lib/gtag'

const DEPTHS = [25, 50, 75, 90]

export default function ScrollTracker() {
  const pathname = usePathname()

  useEffect(() => {
    const seenSections = new Set<string>()
    const seenDepths = new Set<number>()
    const watched = new WeakSet<Element>()

    // ブロックが画面に 40% 以上（画面より大きいブロックは画面の 40% 以上）入ったら「見た」とする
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
    const watchAll = () => {
      document.querySelectorAll('[data-ga-section]').forEach((el) => {
        if (watched.has(el)) return
        watched.add(el)
        observer.observe(el)
      })
    }
    // 後から現れるブロックを拾う（変化のたびに探し直すのは軽い処理だけ）
    const mutations = new MutationObserver(watchAll)
    mutations.observe(document.body, { childList: true, subtree: true })
    watchAll()

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max < window.innerHeight * 0.25) return
      const percent = (window.scrollY / max) * 100
      for (const d of DEPTHS) {
        if (percent >= d && !seenDepths.has(d)) {
          seenDepths.add(d)
          gtagEvent('scroll_depth', { percent: d })
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  return null
}
