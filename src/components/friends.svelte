<script lang="ts">
  import links from './links.ts';
  import Toast from './Toast.svelte';
  import { showToast } from '../stores/toast.ts';
  const chineseProfile = { ...links.me, bio: '一个普通的全栈电子工程师' };
  function copyMe() {
    const chinese = document.documentElement.lang === 'zh-CN';
    navigator.clipboard
      .writeText(JSON.stringify(chinese ? chineseProfile : links.me, null, 2))
      .then(() => showToast(chinese ? '已复制' : 'Copied!', 'success'))
      .catch((err) => showToast((chinese ? '复制失败 ' : 'Copy failed: ') + err, 'error'));
  }
</script>

<Toast />

<div class="w-full">
  <div class="flex flex-col">
    <div class="grid grid-cols-2 lg:grid-cols-3 gap-2">
      {#each links.friends as f}
        <a
          href={f.link}
          target="_blank"
          rel="noopener noreferrer"
          class="hover:bg-primary p-4 rounded-xl"
        >
          <div class="flex gap-x-4 w-full h-full">
            <div class="h-16 w-16 shrink-0 self-center rounded-full overflow-hidden outline-4 outline-white/60">
              <img src={f.pic} alt={f.name} />
            </div>
            <div class="flex flex-col">
              <div>
                <span
                  class="break-all whitespace-normal text-xl font-bold text-white/90 line-clamp-1"
                >
                  {f.name}
                </span>
              </div>
              <div>
                <p class="text-sm/4 text-white/60 line-clamp-3"><span lang="zh-CN">{f.zh}</span><span lang="en">{f.bio}</span></p>
              </div>
            </div>
          </div>
        </a>
      {/each}
    </div>

    <h2 class="mt-10 text-lg font-bold">
      <span lang="zh-CN">本站链接</span><span lang="en">My link</span>
      <span class="mx-2 text-right text-xs text-white/40">
        <span lang="zh-CN">点击复制</span><span lang="en">Click to copy</span>
      </span>
    </h2>

    <button class="cursor-pointer mr-auto hover:bg-primary p-4 rounded-xl text-left" onclick={copyMe}>
      <div class="flex gap-x-4">
        <div class="h-16 w-16 shrink-0 rounded-full overflow-hidden outline-4 outline-white/60">
          <img src={links.me.pic} alt={links.me.name} />
        </div>
        <div class="flex flex-col">
          <div>
            <span class="break-all whitespace-normal text-xl font-bold text-white/90 line-clamp-1">
              {links.me.name}
            </span>
          </div>
          <div>
            <p class="text-sm/4 text-white/60 line-clamp-2"><span lang="zh-CN">{chineseProfile.bio}</span><span lang="en">{links.me.bio}</span></p>
          </div>
        </div>
      </div>
    </button>
  </div>
</div>

<style>
  :global(html[lang="en"]) span[lang="zh-CN"],
  :global(html[lang="zh-CN"]) span[lang="en"] {
    display: none;
  }
</style>
