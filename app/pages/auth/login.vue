<template>
  <div class="login__page">
    <SiteHeader />
      <div class="login__form">
        <fieldset class="fields">
          <div class="field">
            <label class="label"  for="email">Email</label>
            <input type="email" name="email" id="email">
          </div>
          <div class="field">
            <label class="label" for="username">Username</label>
            <input type="text" name="username" id="username">
          </div>
          <div class="field">
            <label class="label" for="password">Password</label>
            <input type="password" name="password" id="password">
          </div>
        </fieldset>
        <button class="btn__submit">Submit</button>
      </div>
  </div>  
</template>

<script lang="ts" setup>
import SiteHeader from '~/components/SiteHeader.vue';
import { useAuthStore } from '~/../stores/auth.ts';

const authStore = useAuthStore();

</script>

<style>
.login__page {
  @apply min-h-screen flex flex-col;
}

.field {
  @apply flex flex-col mb-4;
 }

 .label {
  @apply text-sm font-medium mb-1 text-white;
 }

 .btn__submit {
  @apply bg-blue-500 text-white font-bold mt-6 py-2 px-4 rounded;
 }

 .login__form {
  @apply bg-gray-800 p-6 rounded-lg w-96 h-auto;
 }


</style>