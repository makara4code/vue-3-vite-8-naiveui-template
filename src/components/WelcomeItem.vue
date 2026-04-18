<template>
  <div
    class="item relative flex mt-8 lg:(mt-0 py-[0.4rem] pb-4 pl-[calc(var(--section-gap)/2)]) before:(hidden lg:block content-empty absolute left-0 bottom-[calc(50%+25px)] h-[calc(50%-25px)] border-l border-border) after:(hidden lg:block content-empty absolute left-0 top-[calc(50%+25px)] h-[calc(50%-25px)] border-l border-border) first-of-type:before:hidden last-of-type:after:hidden"
  >
    <i
      class="flex place-items-center place-content-center w-8 h-8 text-body lg:(absolute top-[calc(50%-25px)] -left-[26px] w-[50px] h-[50px] border border-border bg-bg rounded-lg)"
    >
      <slot name="icon"></slot>
    </i>
    <div class="flex-1 ml-4">
      <h3 class="text-[1.2rem] font-medium mb-[0.4rem] text-heading">
        <slot name="heading"></slot>
      </h3>
      <slot></slot>
    </div>
  </div>
</template>
