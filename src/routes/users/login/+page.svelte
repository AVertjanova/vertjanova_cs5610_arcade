<script>
  let { form } = $props();
</script>

<form method="POST">
  <label>
    Input your username
    <input type="text" name="username" placeholder="Username" />
  </label>
  <label>
    Input your password
    <input type="password" name="password" placeholder="Password" />
  </label>
  <button type="submit">Login</button>
</form>
<a href="/auth/github">Login with GitHub</a>
