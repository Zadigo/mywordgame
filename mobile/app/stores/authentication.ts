export const useAuthenticationStore = defineStore('authentication', () => {
  const isAuthenticated = ref<boolean>(false)

  return {
    isAuthenticated
  }
})
