
<?php echo form_open('main/chkdata'); ?>

<body class="hold-transition login-page bg-dark">
  <div class="login-box">
    <div class="login-logo ">
      <b>Login</b>
    </div>
  <!-- /.login-logo -->
    <div class="card">
      <div class="card-body login-card-body">
        <p class="login-box-msg">Sign in to start your session</p>
          Username<div class="input-group mb-3">
            <input type="text" class="form-control" name="username" placeholder="Username" required>
          </div>
          Password<div class="input-group mb-3">
            <input type="password" class="form-control" name="password" placeholder="Password" required>
          </div>
        <div class="alert alert-danger">  
          <span>  <b> Error - </b> รหัสของคุณไม่ถูกต้อง - กรุณาลองไหม่</span>
        </div>
        <div class="row">
          <div class="col-12">
            <input type="submit" class="form-control btn btn-primary" value="Sign in">
          </div>
        </div>
     <!--  <div class="social-auth-links text-center mb-3">
       
        <a href="reg/index" class="btn btn-block btn-success">
          Register
        </a>
        
      </div> -->
      <!-- /.social-auth-links -->

     
    </div>
    <!-- /.login-card-body -->
  </div>
</div>


<?php echo form_close();?>
