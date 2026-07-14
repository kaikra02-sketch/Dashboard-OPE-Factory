 <?php  
  class main_model extends CI_Model {  
    function __construct() { 
      parent::__construct();
    } 

    public function getID($user,$pass)
    {  
        $pass = base64_encode(trim($pass));
        $sql ="SELECT * FROM sys_logs_sf WHERE username='{$user}' and password='{$pass}'; ";
        $query = $this->db->query($sql);  
        if($query->num_rows()!=0)
        {
            $result = $query->result_array();
            return $result[0];  
        }
        else
        {    
            return false;
        }
    }  

    public function CheckSession() 
    {
        if($this->session->userdata('log_id')=="")
        {
            redirect('main/logout');
            return FALSE;
        }
        else
        {  
            return TRUE;  
        }
    }

    public function CheckPermission($para)
    {
        $get_url = trim($this->router->fetch_class().'/'.$this->router->fetch_method());
        $sqlChkPerm = "SELECT sp.name_p,sp.controller
        FROM
        sys_user_shopfloor_permission AS sup
        INNER JOIN permission_shopfloor AS sp ON sp.sp_id = sup.sp_id
        LEFT JOIN permission_group_shopfloor AS spg ON sp.perg_id = spg.perg_id
        WHERE
        sp.enable='1' AND spg.enable='1' AND sup.log_id='{$para}' AND sp.controller='{$get_url}';";
        $excChkPerm = $this->db->query($sqlChkPerm);
        $numChkPerm = $excChkPerm->num_rows();
        if($numChkPerm == 0)
        {
            echo '<script language="javascript">';
            echo 'alert("Permission not found.");';
            echo 'history.go(-1);';
            echo '</script>';
            exit();
        }
    }

    public function insert_stat($name)
    {
        $sql ="INSERT INTO  sys_logs_group_sf (
                            name,
                            enable,
                            created_date,
                            del_flg 
                            )
               VALUES ('$name','1',CURRENT_TIMESTAMP,'0');";          
        $query = $this->db->query($sql);  
        if($query)
        {
            return true;
        }
        else{
            return false;
        }
    }

    public function insert_per_g_model($name,$perg_id)
    {
        $sql ="INSERT INTO  permission_group_shopfloor (
                            name,
                            enable,
                            created_date,
                            del_flg
                            )
               VALUES ('$name','1',CURRENT_TIMESTAMP,'0');";
        $query = $this->db->query($sql);  
        if($query)
        {
            return true;
        }
        else
        {
            return false;
        }
    }

    public function insert_per_model($name, $controller ,$perg_id)
    {  
        $sql ="INSERT INTO permission_shopfloor (
                                              name_p , 
                                              controller , 
                                              perg_id , 
                                              created_date , 
                                              enable , 
                                              del_flg  
                                               )
             VALUES ('$name','$controller','$perg_id',CURRENT_TIMESTAMP,'1','0');";  
        $query = $this->db->query($sql);  
        if($query)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
    
    public function insert_reg($emp_id,$firstname,$lastname,$gender,$email,$dep_id)
    {  
        $sql ="INSERT INTO sys_users (
                                      emp_id,
                                      firstname,
                                      lastname,
                                      gender,
                                      email,
                                      dep_id,
                                      enable,
                                      date_created,
                                      date_updated,
                                      del_flg
                                      ) 
             VALUES ( '$emp_id', '$firstname', '$lastname', '$gender', '$email', '$dep_id', '1', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP,'0' );";          
        $query = $this->db->query($sql);  
        if($query){
            return true;
        }
        else
        {
            return false;
        }
    }
   
    public function insert_acc($username, $password, $ffname, $llname, $gender, $email ,$ugp_id)
    {  
        $passw = base64_encode(trim($password));

        $sql ="INSERT INTO sys_logs_sf (
                                     username,
                                     password,
                                     enable,
                                     created_date,
                                     fname,
                                     lname,
                                     gender,
                                     email,
                                     del_flg,
                                     ugp_id
                                     ) 
             VALUES ( '$username', '$passw', '1', CURRENT_TIMESTAMP, '$ffname', '$llname', '$gender', '$email', '0' ,'$ugp_id');";          
        $query = $this->db->query($sql);  
        if($query)
        {
            return true;
        }
        else
        {
            return false;
        }
    }

    public function insert_path($part_number, $part_name, $enable, $part_pic)
    {
        $sql ="INSERT INTO part_picking (
                                         part_number,
                                         part_name,
                                         enable,
                                         part_pic,
                                         date_updated,
                                         date_created,
                                         del_flg) 
             VALUES ( '$part_number', '$part_name', '$enable', '$part_pic', CURRENT_TIMESTAMP , CURRENT_TIMESTAMP , '0');";          
        $query = $this->db->query($sql);  
        if($query)
        {
            return true;
        }
    }

    public function update_stat($ugp_id,$name)
    {
        $sqlEdt="UPDATE sys_logs_group_sf SET 
                      name          = '$name',
                      enable        = '1',
                      updated_date  = CURRENT_TIMESTAMP,
                      del_flg       = '0'
               WHERE ugp_id = '$ugp_id'";
        $exc_user = $this->db->query($sqlEdt);
        if ($exc_user )
        {
            return true;
        }
        else
        {
            return false;
        }
    }

    public function update_profile($ffname,$llname,$gender,$email,$lid,$stat)
    {
        $sqlEdt="UPDATE  sys_logs_sf SET 
                         fname   = '$ffname',
                         lname   = '$llname',
                         gender  = '$gender',
                         email   = '$email',
                         enable  = '1' ,
                         ugp_id  = '$stat'
                   WHERE log_id = '$lid'";
        $exc_user = $this->db->query($sqlEdt);
        if ($exc_user )
        {
            return true;  
        }
        else
        {
            return false;
        }
    }

    public function update_acc($ffname,$llname,$gender,$email,$lid,$ugp_id)
    {
        $sqlEdt="UPDATE sys_logs_sf SET 
                      fname   = '$ffname',
                      lname   = '$llname',
                      gender  = '$gender',
                      email   = '$email',
                      enable  = '1' ,
                      ugp_id  = '$ugp_id' 
                 WHERE log_id = '$lid'";

        $exc_user = $this->db->query($sqlEdt);
        if ($exc_user )
        {
            return true;  
        }
        else
        {  
            return false;
        }
    }

    public function update_path($part_number, $part_name, $enable, $part_pic, $part_id)
    {
        if($part_pic!='')
        {
            $sqlEdt="UPDATE part_picking SET 
                          part_number      = '$part_number',                
                          part_name        = '$part_name',                
                          enable           = '$enable',
                          part_pic         = '$part_pic',                
                          date_updated     = CURRENT_TIMESTAMP                
                   WHERE  part_id          = '$part_id'";                                
            $exc_user = $this->db->query($sqlEdt);
        }
        else
        { 
            $sqlEdt="UPDATE part_picking SET 
                          part_number      = '$part_number',
                          part_name        = '$part_name',
                          enable           = '$enable',
                          date_updated     = CURRENT_TIMESTAMP
                   WHERE  part_id          = '$part_id'";
            $exc_user = $this->db->query($sqlEdt);
        }
        if($exc_user )
        {
            return true;
        }
        else
        { 
            return false; 
        }
    }

    public function update_emp($emp_id ,$firstname ,$lastname ,$gender ,$email ,$dep_id ,$uid)
    {
        $sqlEdt="UPDATE sys_users SET 
                        emp_id       = '$emp_id',
                        firstname    = '$firstname',
                        lastname     = '$lastname',
                        gender       = '$gender',
                        email        = '$email' ,
                        date_updated = CURRENT_TIMESTAMP,
                        del_flg      = '0',
                        dep_id       = '$dep_id'
                 WHERE  su_id        = '$uid'";
        $exc_user = $this->db->query($sqlEdt);
        if ($exc_user )
        {
            return true;  
        }
        else
        {
            return false;
        }
    }
    public function update_permission_g($perg_id,$name)
    {
        $sqlEdt="UPDATE permission_group_shopfloor SET 
                        name         = '$name',
                        updated_date = CURRENT_TIMESTAMP
                 WHERE  perg_id = '$perg_id'";
        $exc_user = $this->db->query($sqlEdt);
        if ($exc_user )
        {
            return true;  
        }
        else
        { 
            return false; 
        }
    }

    public function update_permission($sp_id,$name_p,$perg_id)
    {
        $sqlEdt="UPDATE permission_shopfloor SET 
                        perg_id       = '$perg_id',
                        name          = '$name',
                        updated_date  = CURRENT_TIMESTAMP  
                 WHERE  sp_id         = '$sp_id'";
        $exc_user = $this->db->query($sqlEdt);
        if ($exc_user)
          {

          return true;  
        
        }
        else
        {  
          return false; 
        }


    }

    function fetch_pass($session_id)
    {
          $fetch_pass=$this->db->query("SELECT * from sys_logs_sf where log_id='$session_id'");
          $res=$fetch_pass->result();
    }
    function change_pass($session_id,$new_pass)
    {
          $new_pass = base64_encode(trim($new_pass));
          $update_pass=$this->db->query("UPDATE sys_logs_sf set password='$new_pass'  where log_id='$session_id'");
    }

    public function delete_permission_g($key='')
    {
 
          $sqlEdt = "UPDATE permission_group_shopfloor SET del_flg='1' , enable='0' , deleted_date = CURRENT_TIMESTAMP  WHERE  perg_id ={$key};";
          $exc_user = $this->db->query($sqlEdt);
   
          if ($exc_user )
          {
            return true;  
      
          }
          else
            {  return false; }


  }
   public function delete_permissionm($key=''){
     //
       $sqlEdt = "UPDATE permission_shopfloor SET del_flg='1' , enable='0' , delete_date = CURRENT_TIMESTAMP  WHERE  sp_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
  }

    public function delete_stat($key=''){

       $sqlEdt = "UPDATE sys_logs_group_sf SET del_flg='1', enable ='0'  , deleted_date = CURRENT_TIMESTAMP  WHERE  ugp_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
  }



    public function delete_p($key=''){
     //
       $sqlEdt = "UPDATE sys_users SET del_flg='1'  , date_deleted = CURRENT_TIMESTAMP  WHERE  su_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
  }

    public function delete_acc_p($key=''){
     //
       $sqlEdt = "UPDATE sys_logs_sf SET del_flg='1', enable = '0'  , deleted_date = CURRENT_TIMESTAMP  WHERE  log_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    }

    public function delete_path($key='')
    {

       $sqlEdt = "UPDATE part_picking SET del_flg='1'  , date_deleted = CURRENT_TIMESTAMP  WHERE  part_id ={$key};";

    $excDelBox = $this->db->query($sqlEdt);
        
    if($excDelBox) { return TRUE; }else { return FALSE; }

    }

 public function selectstat($id){


        $sql="SELECT * FROM sys_logs_group_sf WHERE ugp_id = '$id' ";


         $query = $this->db->query($sql); 
         $data  = $query->result(); 
      
         return $data;

   }

    public function selectOne($id){


        $sql="SELECT  su.su_id,
                      su.emp_id,
                      su.firstname,
                      su.lastname,
                      su.gender,
                      su.email,
                      su.dep_id,
                      sd.dep_id,
                      sd.sec_name 
              FROM sys_users AS su LEFT JOIN sys_department AS sd ON su.dep_id = sd.dep_id
              WHERE su.su_id = '$id' ";
         // $this->db->select('');
         // $this->db->from('sys_users');

         // $this->db->join('sys_department', 'sys_department.dep_id = sys_users.dep_id','inner');
         // $this->db->where('sys_users.su_id',$id);
         $query = $this->db->query($sql); 
         $data  = $query->result(); 
      
         return $data;

   }

   public function insertsupwork($res){
    foreach ($res as $data){
      $qry_inp =  "INSERT INTO production_actual (wi, line_cd, item_cd, plan_qty, act_qty, seq_no, 
      shift_prd, manpower_no, lot_no, comp_flg, transfer_flg, del_flg, updated_date)
      VALUES ('{$data['wi']}', '{$data['linecd']}', '{$data['itemcd']}', '{$data['planqty']}', '{$data['actqty']}', 
      '{$data['seqno']}', '{$data['shiftprd']}', '{$data['manpowno']}', '{$data['lotno']}', '{$data['compflg']}', 
      '{$data['transflg']}', '{$data['delflg']}', {$data['dateupdate']} )";
      $query = $this->db->query($qry_inp);
    }
    
    return $query;
   }

   public function getDatasupwork($wi){
    $qry_inp =  "SELECT * from sup_work_plan_supply_dev AS SWD
    where WI = '{$wi}' and LVL = '1'";
    $query = $this->db->query($qry_inp); 
    $res = $query->result();
    return $res;
   }

   public function update_compflg($wi){
    $qry_inp =  "UPDATE sup_work_plan_supply_dev 
    SET PRD_COMP_FLG = '9', UPDATE_DATE = getdate(), UPDATE_BY = '{$this->session->userdata("firstname")}'
    WHERE WI = '{$wi}' ";
    $query = $this->db->query($qry_inp);
    return $query;
   }

   public function sum_check($wi){
    $qry_inp =  "SELECT sum(qty) as wisum from production_actual_detail where wi_plan = '{$wi}'";
    $query = $this->db->query($qry_inp); 
    $res = $query->result();
    return $res;
   }

   public function sup_plan_all(){
    $qry_inp =  "SELECT SWD.*, PA.act_qty , PA.comp_flg , PA.del_flg FROM sup_work_plan_supply_dev AS SWD LEFT JOIN production_actual AS PA ON PA.wi = SWD.WI
    WHERE SWD.LVL = '1' AND SWD.WORK_ODR_DLV_DATE BETWEEN dateadd(day, -30, getdate()) AND getdate() AND SWD.PRD_COMP_FLG <> '9'
     ";
    $query = $this->db->query($qry_inp); 
    $res = $query->result();
    return $res;
   }

   public function sup_plan_select($pdname){
    $qry_inp =  "SELECT SWD.*, PA.act_qty , PA.comp_flg , PA.del_flg FROM sup_work_plan_supply_dev AS SWD LEFT JOIN production_actual AS PA ON PA.wi = SWD.WI
    WHERE SWD.LVL = '1' AND SWD.WORK_ODR_DLV_DATE BETWEEN dateadd(day, -30, getdate()) AND getdate() AND SWD.PRD_COMP_FLG <> '9'
    AND SWD.PD = '{$pdname}' ";
    $query = $this->db->query($qry_inp); 
    $res = $query->result();
    return $res;
   }

   public function sup_plan_selectdate($pdname, $date){
    $qry_inp =  "SELECT SWD.*, PA.act_qty , PA.comp_flg , PA.del_flg FROM sup_work_plan_supply_dev AS SWD LEFT JOIN production_actual AS PA ON PA.wi = SWD.WI
    WHERE SWD.LVL = '1' AND SWD.WORK_ODR_DLV_DATE BETWEEN '{$date['datestart']}' AND '{$date['dateend']}' AND SWD.PRD_COMP_FLG <> '9'
    AND SWD.PD = '{$pdname}' ";
    $query = $this->db->query($qry_inp); 
    $res = $query->result();
    return $res;
   }


   public function getLineshift($input, $st, $ed, $condition){
    $begin = $st;
    $end = $ed;
    $res = array();
    if($input['depname'] === 'ALL'){
      $execname="SELECT DISTINCT line_id as lineid
      FROM sys_line_mst "; 
    }elseif($input['depname'] <> ''){
      $execname="SELECT DISTINCT line_id as lineid
      FROM sys_line_mst
      WHERE dep_cd = '{$input['depname']}'"; 
    }
    $lineid = $this->db->query($execname);

    foreach($lineid->result_array() as $id){
    $sql="EXEC [dbo].[GETIDLINEMONITORING] @datestart = '{$input['datestart']}' 
    ,@timebegin ='{$begin}' ,@timeend = '{$end}' ,@id = '{$id['lineid']}'";

    $execlineA = $this->db->query($sql);
    
    foreach($execlineA->result_array() as $data){
      $sqlexectime = "EXEC [dbo].[GETLINEMONITORING] @line_id = '{$data['lsdline_id']}', @datestart = '{$input['datestart']}' 
      ,@timebegin ='{$begin}' ,@timeend = '{$end}', @condition = '{$condition}' ";
			
			$exectime = $this->db->query($sqlexectime);			
			
      $time = array();	
      foreach($exectime->result_array() as $sm){
        array_push($time, array('st_type'=>$sm['st_type'], 'stday'=>$sm['stday'], 'edday'=>$sm['edday'], 'sthour'=>$sm['sthour'], 'stminute'=>$sm['stminute'], 'edhour'=>$sm['edhour'],'edminute'=>$sm['edminute']));
      }
      array_push($res, array('line_cd'=>$data['slmline_cd'], 'efficientcy'=>$data['efficientcy'], 'line_name'=>$data['slmline_name'],'time'=>$time));
    }
    }
    
    return $res;
   }

   public function checkrangecolor($time){
    
    $tmp = 0;
    if ($time['sthour'] === $time['edhour'] and $time['stday'] === $time['edday']){
      $tmp = $time['edminute'] - $time['stminute'];
    }elseif($time['sthour'] <> $time['edhour'] and $time['stday'] === $time['edday']){ 
      $range = 0;
      $minusrange = 0;
      $minus = $time['edhour'] - $time['sthour']; //find diff hour
      $range = 60 * $minus; //convert diff hour to minutes
      $minusrange = $range - $time['stminute']; //find range stminute
      $tmp = $time['edminute'] + $minusrange;//combine stminute and ed minute together
    }elseif($time['sthour'] <> $time['edhour'] and $time['stday'] <> $time['edday']){
      $range = 0;
      $minusrange = 0;
      $minus = $time['edhour'] - $time['sthour']; //find diff hour
      $range = 60 * $minus; //convert diff hour to minutes
      $minusrange = $range - $time['stminute']; //find range stminute
      $tmp = $time['edminute'] + $minusrange;//combine stminute and ed minute together
      $tmp = (60 * 24) + $tmp; //convert from day
    }

    $tmp = $tmp / 2.5; // make it short
    
    for ($i = 0; $i < $tmp; $i++) { 
      if($time['st_type'] === '1'){// Loss time
        echo"<span id='red'>&nbsp;";
      }elseif($time['st_type'] === '2'){// normal production
        echo"<span id='green'>&nbsp;";
      }elseif($time['st_type'] === '3'){// break time
        echo"<span id='gray'>&nbsp;";
      }elseif($time['st_type'] === '4'){// lunch time
        echo"<span id='yellow'>&nbsp;";
      }elseif($time['st_type'] === '5'){// OT brake time
        echo"<span id='gray'>&nbsp;";
      }else{
        echo"<span >&nbsp;";
      }
    }
    
    return true;
   }







   public function selectper($id){

    $sql="SELECT * FROM permission_shopfloor AS pp INNER JOIN permission_group_shopfloor AS pgp ON pp.perg_id = pgp.perg_id WHERE sp_id = $id";
    $query = $this->db->query($sql); 
    $data  = $query->result(); 
    return $data;


   }
   public function selectperg($id){

    $sql="SELECT * FROM permission_group_shopfloor WHERE perg_id = $id AND del_flg = '0'";
    $query = $this->db->query($sql); 
    $data  = $query->result(); 
    return $data;


   }
    public function select(){


        $sql="SELECT  * FROM sys_department ";
         // $this->db->select('');
         // $this->db->from('sys_users');
              
         // $this->db->join('sys_department', 'sys_department.dep_id = sys_users.dep_id','inner');
         // $this->db->where('sys_users.su_id',$id);
         $query = $this->db->query($sql); 
         $data  = $query->result(); 
      
         return $data;

   }
    public function selecttwo($id){


        // $sql="SELECT  *  FROM sys_logs WHERE log_id = $id";

        $sql =  "SELECT
     sl.log_id,
    sl.username,
    sl.enable,
    sl.created_date,
    sl.fname,
    sl.lname,
    sl.gender,
    sl.email,
    slg.name,
    sl.ugp_id

    FROM
    sys_logs_sf AS sl 
    inner JOIN sys_logs_group_sf AS slg ON sl.ugp_id = slg.ugp_id WHERE log_id = $id" ;    

         // $this->db->select('');
         // $this->db->from('sys_users');
         // $this->db->join('sys_department', 'sys_department.dep_id = sys_users.dep_id','inner');
         // $this->db->where('sys_users.su_id',$id);
         $query = $this->db->query($sql); 
         $data  = $query->result(); 
      
         return $data;

   }

   public function select_subworkplan($date1,$date2,$dep_ch)
  {
    if($dep_ch != "ALL"){
            $dated = str_replace('-', '/', $date2);
            $tomorrow = date('Y-m-d',strtotime($dated . "-1 days"));
            $sql="SELECT SWD.WORK_ODR_DLV_DATE , SWD.WI , SWD.PD , SWD.LINE_CD , SWD.ITEM_CD , SWD.ITEM_NAME , SWD.QTY ,SWD.MODEL,  PA.comp_flg , PA.del_flg , ISNULL(SUM(PA.act_qty) ,0) AS act_qty FROM sup_work_plan_supply_dev AS SWD LEFT JOIN production_actual AS PA ON PA.wi = SWD.WI
            WHERE SWD.LVL = '1' AND SWD.PD = '$dep_ch' AND SWD.WORK_ODR_DLV_DATE BETWEEN '$date1 00:00:00' AND '$tomorrow 23:59:59' GROUP BY SWD.WORK_ODR_DLV_DATE , SWD.MODEL , SWD.WI , SWD.PD , SWD.LINE_CD , SWD.ITEM_CD 
            , SWD.ITEM_NAME , SWD.QTY,  PA.comp_flg , PA.del_flg";
         
          $exc = $this->db->query($sql);
          $data  = $exc->result();

             return $data; 
        }else{
          $dated = str_replace('-', '/', $date2);
          $tomorrow = date('Y-m-d',strtotime($dated . "-1 days"));
          $sql="SELECT SWD.WORK_ODR_DLV_DATE , SWD.WI , SWD.PD,SWD.LINE_CD , SWD.ITEM_CD , SWD.ITEM_NAME , SWD.QTY ,SWD.MODEL,  PA.comp_flg , PA.del_flg , ISNULL(SUM(PA.act_qty) ,0) AS act_qty FROM sup_work_plan_supply_dev AS SWD LEFT JOIN production_actual AS PA ON PA.wi = SWD.WI
            WHERE SWD.LVL = '1' AND SWD.WORK_ODR_DLV_DATE BETWEEN '$date1 00:00:00' AND '$tomorrow 23:59:59' GROUP BY SWD.WORK_ODR_DLV_DATE , SWD.WI , SWD.PD, SWD.MODEL, SWD.LINE_CD , SWD.ITEM_CD , SWD.ITEM_NAME
             , SWD.QTY , PA.comp_flg , PA.del_flg";

            $exc = $this->db->query($sql);
            $data  = $exc->result();

             return $data; 
           }
  }

  function select_date($date1,$date2,$dep_ch)
      {

        if('$dep_ch' != ""){
           $dated = str_replace('-', '/', $date2);
            $tomorrow = date('Y-m-d',strtotime($dated . "+1 days"));
           $sql = "SELECT DISTINCT
                   PA.*,
                   SL.dep_cd,
                  FROM
                   production_actual AS PA
                  LEFT JOIN sys_line_mst AS SL 
                   ON PA.line_cd = SL.line_cd
                  LEFT JOIN production_emp_detail AS PED 
                   ON PA.wi = PED.wi_plan AND PA.seq_no = PED.prd_seq_no
                  LEFT JOIN sys_user AS SU
                   ON PED.staff_cd = SU.emp_id
                  WHERE SL.dep_cd = '$dep_ch' AND PA.updated_date BETWEEN '$date1 00:00:00' AND '$tomorrow 23:59:59' ;";
            $exc = $this->db->query($sql);

            $data  = $exc->result();

             return $data; 
        }else{
            $dated = str_replace('-', '/', $date2);
            $tomorrow = date('Y-m-d',strtotime($dated . "+1 days"));
          $sql = "SELECT DISTINCT
                   PA.*,
                   SL.dep_cd
                  FROM
                   production_actual AS PA
                  LEFT JOIN sys_line_mst AS SL 
                   ON PA.line_cd = SL.line_cd
                  LEFT JOIN production_emp_detail AS PED 
                   ON PA.wi = PED.wi_plan AND PA.seq_no = PED.prd_seq_no
                  LEFT JOIN sys_user AS SU
                   ON PED.staff_cd = SU.emp_id
                  WHERE PA.updated_date BETWEEN '$date1 00:00:00' AND '$tomorrow 23:59:59' ;";
            $exc = $this->db->query($sql);

            $data  = $exc->result();

             return $data; 

        }
      }

   public function select_path($id)
   {

    $sql="SELECT  *  FROM part_picking WHERE part_id = $id ";
         // $this->db->select('');
         // $this->db->from('sys_users');
         // $this->db->join('sys_department', 'sys_department.dep_id = sys_users.dep_id','inner');
         // $this->db->where('sys_users.su_id',$id);
         $query = $this->db->query($sql); 
         $data  = $query->result(); 
      
         return $data;

   }
    

    public function get_prof($id){
  $this->db->select('*');
      $this->db->from('sys_users');
  
      $this->db->where('su_id',$id);
      $query = $this->db->get(); 
      $data = $query->result(); 
      
      return $data;

    }


     public function getdata($id){
      $sql="SELECT * FROM sys_users WHERE su_id = $id";
      $query = $this->db->query($sql); 
      $data = $query->result(); 
      
      return $data;
   }


  public function per_g_enable($key=''){

    $sqlEdt = "UPDATE permission_group_shopfloor SET enable='1'  , updated_date = CURRENT_TIMESTAMP  WHERE  perg_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }


  }
  public function per_g_disable($key=''){

      $sqlEdt = "UPDATE permission_group_shopfloor SET enable='0'  , updated_date = CURRENT_TIMESTAMP  WHERE  perg_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }



  }
  public function permission_e($key=''){
     
         $sqlEdt = "UPDATE permission_shopfloor SET enable='1'  , updated_date = CURRENT_TIMESTAMP  WHERE  sp_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }

  public function permission_d($key=''){
     
         $sqlEdt = "UPDATE permission_shopfloor SET enable='0'  , updated_date = CURRENT_TIMESTAMP  WHERE  sp_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }




   public function user_permission_e($key=''){
     
         $sqlEdt = "UPDATE sys_users SET enable='1'  , date_updated = CURRENT_TIMESTAMP  WHERE  su_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }


  public function user_permission_d($key=''){
    
         $sqlEdt = "UPDATE sys_users SET enable='0' , date_updated = CURRENT_TIMESTAMP  WHERE su_id = {$key};";
    $exc_user = $this->db->query($sqlEdt);
 
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }




   public function stat_permission_e($key=''){
     
         $sqlEdt = "UPDATE sys_logs_group_sf SET enable='1'    WHERE  ugp_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }
   public function stat_permission_d($key=''){
     
         $sqlEdt = "UPDATE sys_logs_group_sf SET enable='0'    WHERE  ugp_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }


   public function acc_permission_e($key=''){
     
         $sqlEdt = "UPDATE sys_logs_sf SET enable='1'    WHERE  log_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }
   public function acc_permission_d($key=''){
     
         $sqlEdt = "UPDATE sys_logs_sf SET enable='0'    WHERE  log_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }

   public function acc_updated_date($key=''){
     
         $sqlEdt = "UPDATE sys_logs_sf SET updated_date = CURRENT_TIMESTAMP  WHERE  log_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }

   public function path_updated_date($key=''){
     
         $sqlEdt = "UPDATE part_picking SET date_updated = CURRENT_TIMESTAMP  WHERE  part_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }



    public function LossList2() {

       $sql =  "SELECT
                       LA.*, SL.loss_cd,
                       SL.description_th AS 'loss_detail_TH',
                       SL.description_en AS 'loss_detail_EN',
                       SS.sk_name,
                       SS.sk_description,
                       SLI.dep_cd
                      
                    FROM
                     loss_actual AS LA
                    LEFT JOIN sys_loss_mst AS SL ON LA.loss_cd_id = SL.id
                    LEFT JOIN sys_skill_chart_mst AS SS ON LA.line_op_id = SS.sk_id
                    LEFT JOIN sys_line_mst AS SLI ON LA.line_cd = SLI.line_cd
                   ";

    $query = $this->db->query($sql); 
    $result = $query->result();
    return $result;
    }

        public function LossList($date1,$date2,$dep_ch) {
        if($dep_ch != "ALL"){
           $sql =  "SELECT
                           LA.*, SL.loss_cd,
                           SL.description_en AS 'loss_detail_EN',
                           SS.sk_name,
                           SS.sk_description,
                           SLI.dep_cd
                          
                        FROM
                         loss_actual AS LA
                        LEFT JOIN sys_loss_mst AS SL ON LA.loss_cd_id = SL.id
                        LEFT JOIN sys_skill_chart_mst AS SS ON LA.line_op_id = SS.sk_id
                        LEFT JOIN sys_line_mst AS SLI ON LA.line_cd = SLI.line_cd
                        WHERE
                        SLI.dep_cd = '$dep_ch' AND LA.updated_date BETWEEN '$date1 00:00:00' AND '$date2 23:59:59'";

           $query = $this->db->query($sql); 
           $result = $query->result();
           return $result ;
        }else{
           $sql =  "SELECT
                           LA.*, SL.loss_cd,
                           SL.description_en AS 'loss_detail_EN',
                           SS.sk_name,
                           SS.sk_description,
                           SLI.dep_cd
                          
                        FROM
                         loss_actual AS LA
                        LEFT JOIN sys_loss_mst AS SL ON LA.loss_cd_id = SL.id
                        LEFT JOIN sys_skill_chart_mst AS SS ON LA.line_op_id = SS.sk_id
                        LEFT JOIN sys_line_mst AS SLI ON LA.line_cd = SLI.line_cd
                        WHERE LA.updated_date BETWEEN '$date1 00:00:00' AND '$date2 23:59:59'";

           $query = $this->db->query($sql); 
           $result = $query->result();
           return $result ;
        }

    }



    public function FM($date1,$date2,$dep_ch) {

    $sql="SELECT * FROM four_m_record WHERE pd_cd = '$dep_ch' AND updated_date BETWEEN '$date1 00:00:00' AND '$date2 23:59:59'";
    $query = $this->db->query($sql);
    $result = $query->result();
    return $result;
    }


   public function path_enable($key=''){
     
         $sqlEdt = "UPDATE part_picking SET enable='1'    WHERE  part_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }
   public function path_disable($key=''){
     
         $sqlEdt = "UPDATE part_picking SET enable='0'    WHERE  part_id ={$key};";


    $exc_user = $this->db->query($sqlEdt);
   
    if ($exc_user ){
      
      return true;  
      
    }else{  return false; }
    
  }



 function showmenu(){
    $sql =  "SELECT
    DISTINCT mgp.g_name AS g_name,
    mgp.icon_menu,
    mgp.enable,
    mpp.menu_g_id,
    mgp.menu_g_id AS mg,
    mgp.order_by
    FROM
    menu_part_picking AS mpp 
    inner JOIN menu_group_part_picking AS mgp ON mgp.menu_g_id = mpp.menu_g_id WHERE mgp.enable = '1' ORDER BY mgp.order_by ASC;";    
    $query = $this->db->query($sql); 
    $result = $query->result();
    return $result;
 }
 function givemeid($para){
  $sql ="SELECT *  FROM menu_part_picking WHERE method='$para'  ";
    $query = $this->db->query($sql);  
   $data = $query->result(); 
   return $data;
 }


 
  
 
  #####################//HEADPAGE//####################################
   function hp_result_acc() {
  
      $sql ="SELECT COUNT(enable) AS enable FROM sys_logs_sf WHERE enable='1' ";
      $res =$this->db->query($sql);
      return $res->row()->enable;
      
     

    }
    function hp_result_los() {
  
      $sql ="SELECT COUNT(id) AS id FROM loss_actual ";
      $res =$this->db->query($sql);
      return $res->row()->id;
      
     

    }
    function hp_result_del_emp() {###################################
  
      $sql ="SELECT
        COUNT(PA.id) AS id
        FROM
        production_actual AS PA
        LEFT JOIN sys_line_mst AS SL 
        ON PA.line_cd = SL.line_cd
        LEFT JOIN production_emp_detail AS PED 
        ON PA.wi = PED.wi_plan
        LEFT JOIN sys_user AS SU
        ON PED.staff_cd = SU.emp_id
        WHERE PA.updated_date BETWEEN '2020-06-02' AND '2020-06-27'";
      $res =$this->db->query($sql);
      return $res->row()->id;
      
     

    }
    function hp_result_dis_acc() {
  
      $sql ="SELECT COUNT(enable) AS enable FROM sys_logs_sf WHERE enable='0' ";
      $res =$this->db->query($sql);
      return $res->row()->enable;
      
     

    }
 
      public function deluserg_permission($ugp_id)
  {
    $sql  =  "DELETE FROM sys_userg_shopfloor_permission WHERE ugp_id = '$ugp_id'";
    $query = $this->db->query($sql); 
    if ($query) { 
      return true; 
    } 
    else{
       return false;
    } 
  }

  public function insertuserg_permission($ugp_id,$spg)
  {
     $sql  = "INSERT INTO sys_userg_shopfloor_permission(ugp_id, perg_id, created_date) VALUES ('$ugp_id','$spg',CURRENT_TIMESTAMP)";
     $query = $this->db->query($sql);
    if ($query) { 
      return true; 
    } 
    else{
       return false;
    }
  }

  public function deluser_permission($log_id)
  {
    $sql  =  "DELETE FROM sys_user_shopfloor_permission WHERE log_id = $log_id";
    $query = $this->db->query($sql); 
    if ($query) { 
      return true; 
    } 
    else{
       return false;
    } 

  }
   public function insertuser_permission($log_id,$sp)
  {
     $sql  = "INSERT INTO sys_user_shopfloor_permission(log_id, sp_id, created_date) VALUES  ('$log_id','$sp',CURRENT_TIMESTAMP)";
     $query = $this->db->query($sql);
    if ($query) { 
      return true; 
    } 
    else{
       return false;
    }
    
  }

### ajax

    public function find_pd($dep_ch)
    {
      if('$dep_cd' != ""){
      $qry_inp2 = "SELECT 
              
                PAD.pd,
                PAD.line_cd,
                PAD.wi_plan,
                PAD.item_cd,
                PAD.item_name,
                SWP.QTY,
                ISNULL(MAX(PAD.number_qty),0) AS number_qty

               FROM production_actual_detail AS PAD
              LEFT JOIN sup_work_plan_supply_dev AS SWP
               ON SWP.WI = PAD.wi_plan WHERE PAD.pd = '$dep_ch'
              GROUP BY  PAD.pd , PAD.line_cd ,PAD.item_name , PAD.wi_plan , PAD.item_cd , SWP.QTY ";
      

             
        }else{
        $qry_inp2 = "SELECT 
              
                PAD.pd,
                PAD.line_cd,
                PAD.wi_plan,
                PAD.item_cd,
                PAD.item_name,
                SWP.QTY,
                ISNULL(MAX(PAD.number_qty),0) AS number_qty

               FROM production_actual_detail AS PAD
              LEFT JOIN sup_work_plan_supply_dev AS SWP
               ON SWP.WI = PAD.wi_plan
              GROUP BY  PAD.pd , PAD.line_cd ,PAD.item_name , PAD.wi_plan , PAD.item_cd , SWP.QTY";

        }
          $query = $this->db->query($qry_inp2); 
            $result = $query->result();
        return $result;

    }

    function getPdDetails($pd_id){
      $sql="SELECT  
                        PAD.pd,
                        PAD.line_cd,
                        PAD.wi_plan,
                        PAD.item_cd,
                        PAD.item_name,
                        PAD.seq_no,
                        max(PAD.end_time) AS endtime,
                        
                        SWP.QTY,
                        MAX(PAD.number_qty) AS number_qty

             FROM production_actual_detail AS PAD
             LEFT JOIN sup_work_plan_supply_dev AS SWP
              ON SWP.WI = PAD.wi_plan WHERE PAD.pd = '$pd_id'
             GROUP BY  PAD.pd , PAD.line_cd , PAD.wi_plan , PAD.item_cd ,PAD.seq_no, SWP.QTY , PAD.item_name ORDER BY  endtime ";
            $query = $this->db->query($sql); 
            $data = $query->result();

            $sql2="SELECT DISTINCT line_cd FROM production_actual_detail WHERE pd = '$pd_id' ORDER BY line_cd ASC ";
            $query2 = $this->db->query($sql2); 
            $data2 = $query2->result();


      $resulta = $this->db->query("SELECT DISTINCT line_cd FROM production_actual_detail WHERE pd = '$pd_id';")->result_array();
      $output ="<div class='row'>";
      if(count($resulta) >'0'){

      foreach($data2 as $row2)
      {

      $exam = $row2->line_cd ;
        foreach($data as $row)
        {

          if($row->line_cd == $row2->line_cd){
            $qty = $row->QTY;
            $num_qty = $row->number_qty;
            $sum2 = ($num_qty / $qty);
            $average = $sum2 * 100 ;
            $wi_p =$row->wi_plan;
            $itemc =$row->item_cd;
            $itemn =$row->item_name;
            $seq =$row->seq_no;
            
            // $sumsec = substr($average,0,2);
          }
        }

              $output .=  "
                <div class='col-lg-3 col-12'>
                    <b><h1>".$row2->line_cd."</h1></b>
                      <div class='small-box ' style='background-color: #FFE1E1'>
                        <div class='inner'>
                          <div class='form-group'>
                            <div class='form-inline'> ";

                              if($row->line_cd == $row2->line_cd)
                              {

                                  $output .="  <input disabled type='text' class='knob' value=".$average." data-skin='tron' data-thickness='0.2' data-width='150' data-height='150' data-fgColor='#01AF01' data-readonly='true' >   
                                                  <b>SEQ NO : ".$row->seq_no."<br>
                                                     WI     : ".$row->wi_plan."<br> 
                                                     PLAN   : ".$row->QTY."<br> 
                                                     ACTUAL : ".$num_qty."<br> 
                                                     ITEM CD : ".$row->item_cd."<br> 
                                                     ITEM NAME: ".$row->item_name."</b> 
                                                  
                                                  <br>
                                                </div>  ";
                              }
                              else
                              {
                                  $output .="  <input disabled type='text' class='knob' value=".$average." data-skin='tron' data-thickness='0.2' data-width='150' data-height='150' data-fgColor='#01AF01' data-readonly='true'>  
                                                <b>  SEQ NO : ".$seq."<br>
                                                     WI     : ".$wi_p."<br> 
                                                     PLAN   : ".$qty."<br> 
                                                     ACTUAL : ".$num_qty."<br> 
                                                     ITEM CD : ".$itemc."<br>  
                                                     ITEM NAME: ".$itemn."</b> 
                                                  
                                                  <br>
                                                </div>  ";   
                              }

              $output .=" <table id=".$exam." class='table  table-light' >
                              <thead>
                                <tr>
                                  <th></th>
                                  <th> WI Plan </th>
                                  <th> QTY </th>
                                  <th> Remain </th>
                                  <th> End time </th>
                                </tr>
                              </thead>
                              <tbody> ";

      foreach($data as $row){



        if ($row->line_cd == $row2->line_cd) {

        $number = $row->number_qty ;
        $qty = $row->QTY ;
        $SUM = $row->QTY - $row->number_qty  ;          
          $output .= "  <tr>    
                          <td></td>
                          <td>$row->wi_plan</td>
                          <td>$row->QTY</td>
                          <td>$SUM </td>
                          <td>$row->endtime </td>
                        </tr>
                     " ;
        }
     }

      $output .="</tbody>
                </table>
              </div>
            </div>
          </div>
        </div>";   


    $output .="      
      <script>
       var table = $('#".$exam."').DataTable({
                  paging: true,
                  lengthChange: true,
                  searching: false,
                  ordering: true,
                  info: false,
                  autoWidth: false,
                  responsive: true,
                 
                  pageLength : 5,
     
                    lengthMenu: [[5, 10, 20, -1], [5, 10, 20, 'All']],
                  responsive: {
                      details: {
                                  type: 'column'
                                }
                              },
                columnDefs: [{
                                className: 'control',
                                orderable: false,
                                targets: 0
                            }],
                                order: [4, 'desc']
                            });
      </script>";

    }
      }else{
            $output .=  "
                <div class='col-lg-3 col-12'>
                    <b><h1>NO DATA</h1></b>
                      <div class='small-box ' style='background-color: #FFE1E1'>
                        <div class='inner'>
                          <div class='form-group'>
                            <div class='form-inline'> 
                              <input disabled type='text' class='knob' value='0' data-skin='tron' data-thickness='0.2' data-width='200' data-height='200' data-fgColor='#01AF01'>   
                                                  <b><h1>NO DATA</h1></b> 
                                                  
                                                  <br>
                                                </div>

                            <table id='example' class='table  table-light' >
                              <thead>
                                <tr>
                                  <th></th>
                                  <th> Line Cd </th>
                                  <th> WI Plan </th>
                                  <th> QTY </th>
                                  <th> Remain </th>
                                </tr>
                              </thead>
                              <tbody> 
                                <tr>    
                                  <td colspan='5'>NO DATA</td>
                                </tr>  
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div> 
                    " ;        
      }
// 
// if($row->pd == "" )


      $output .="
              <script type='text/javascript'>
               

          $(function () {
            /* jQueryKnob */

            $('.knob').knob({
              /*change : function (value) {
               //console.log('change : ' + value);
               },
               release : function (value) {
               console.log('release : ' + value);
               },
               cancel : function () {
               console.log('cancel : ' + this.value);
               },*/
              draw: function () {

                // 'tron' case
                if (this.$.data('skin') == 'tron') {

                  var a   = this.angle(this.cv)  // Angle
                    ,
                      sa  = this.startAngle          // Previous start angle
                    ,
                      sat = this.startAngle         // Start angle
                    ,
                      ea                            // Previous end angle
                    ,
                      eat = sat + a                 // End angle
                    ,
                      r   = true

                  this.g.lineWidth = this.lineWidth

                  this.o.cursor
                  && (sat = eat - 0.3)
                  && (eat = eat + 0.3)

                  if (this.o.displayPrevious) {
                    ea = this.startAngle + this.angle(this.value)
                    this.o.cursor
                    && (sa = ea - 0.3)
                    && (ea = ea + 0.3)
                    this.g.beginPath()
                    this.g.strokeStyle = this.previousColor
                    this.g.arc(this.xy, this.xy, this.radius - this.lineWidth, sa, ea, false)
                    this.g.stroke()
                  }

                  this.g.beginPath()
                  this.g.strokeStyle = r ? this.o.fgColor : this.fgColor
                  this.g.arc(this.xy, this.xy, this.radius - this.lineWidth, sat, eat, false)
                  this.g.stroke()

                  this.g.lineWidth = 2
                  this.g.beginPath()
                  this.g.strokeStyle = this.o.fgColor
                  this.g.arc(this.xy, this.xy, this.radius - this.lineWidth + 1 + this.lineWidth * 2 / 3, 0, 2 * Math.PI, false)
                  this.g.stroke()

                  return false
                }
              }
            })




          })

        </script>
        ";
$output .="</div>";



     return $output;
    }

  }

  ?>   