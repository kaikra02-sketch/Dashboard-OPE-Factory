<?php

use LDAP\Result;

class main_model extends CI_Model
{
  var $FA;
  var $SS;
  function __construct()
  {
    parent::__construct();
    $this->load->database();
  }
  
  
  public function selDefectLine($lineCD)
  {
    if ($lineCD == 'All') {
      $qry_inp =  "SELECT
                    *
                  FROM
                    sys_exp_defect_mst
                  WHERE
                  status_flg = '1'
                  ORDER BY
                  def_cd ASC";
      $query = $this->db->query($qry_inp);
      $result = $query->result_array();
      return $result;
    } else {
      $qry_inp = "SELECT
                    permission_defect.* ,
                    sys_line_mst.* ,
                    sys_exp_defect_mst.def_cd,
                    sys_exp_defect_mst.def_name_en
                  FROM
                    permission_defect LEFT JOIN sys_line_mst ON permission_defect.line_cd = sys_line_mst.line_id
                    LEFT JOIN sys_exp_defect_mst ON permission_defect.def_id = sys_exp_defect_mst.def_id
                  WHERE
                    sys_line_mst.enable = '1' AND sys_line_mst.line_cd = '$lineCD' AND sys_exp_defect_mst.status_flg = '1'
                  ORDER BY
                    permission_defect.def_id ASC";
      $query = $this->db->query($qry_inp);
      $result = $query->result_array();
      return $result;
    }
  }
  public function selDefectLineTransaction($WI, $ITEM, $SEQ, $LOT, $PWIID, $ST, $ET, $TYPE)
  {
    // $this->SS = $this->load->database('test_fa02', true);
    $qry_inp =  "SELECT
                  dt.dt_line_cd ,
                CASE	
                    WHEN dt.dt_item_type = 1 THEN
                    'FG' ELSE 'CP' 
                  END AS dt_item_type,
                  dt.dt_type ,
                  dt.dt_seq_no ,
                  dt.dt_qty ,
                  dt.dt_actual_date ,
                  STUFF((
                              SELECT ' ' + pedr.staff_cd  , ' ' + sau.sau_fname , ' ' + sau.sau_lname
                              FROM production_emp_detail_realtime AS pedr LEFT JOIN sys_app_user AS sau ON pedr.staff_cd = sau.sau_username
                               WHERE pedr.pwi_id = dt.pwi_id
                               FOR XML PATH(''), TYPE).value('.', 'NVARCHAR(MAX)'), 1, 1, '') AS dt_actual_by ,
                  dt.dt_updated_date ,
                  STUFF((
                              SELECT ' ' + pedr.staff_cd  , ' ' + sau.sau_fname , ' ' + sau.sau_lname
                              FROM production_emp_detail_realtime AS pedr LEFT JOIN sys_app_user AS sau ON pedr.staff_cd = sau.sau_username
                               WHERE pedr.pwi_id = dt.pwi_id
                               FOR XML PATH(''), TYPE).value('.', 'NVARCHAR(MAX)'), 1, 1, '') AS dt_updated_by 
                FROM
                  defect_transactions AS dt
                WHERE
                  dt.dt_wi_no = '$WI' 
                  AND dt.dt_item_cd = '$ITEM' 
                  AND dt.dt_seq_no = '$SEQ' 
                  AND dt.dt_lot_no = '$LOT' 
                  AND dt.pwi_id = '$PWIID' 
                  AND dt.dt_id BETWEEN '$ST' 
                  AND '$ET' AND dt.dt_type = '$TYPE' AND dt.dt_status_flg != 5
                  GROUP BY
	                dt.dt_line_cd ,dt.dt_item_type ,dt.dt_type ,
	                dt.dt_seq_no ,dt.dt_qty ,dt.dt_actual_date ,dt.dt_updated_date ,dt.pwi_id
                  UNION ALL 
                  SELECT
                  	'TOTAL' AS dt_line_cd ,
                    NULL AS dt_item_type,
                  	NULL AS dt_type ,
                  	NULL AS dt_seq_no ,
                  	SUM ( dt.dt_qty ) dt_qty ,
                  	NULL AS dt_actual_date ,
                  	'undefined' AS dt_actual_by,
                  	NULL AS dt_updated_date ,
                  	'undefined' AS dt_updated_by 
                  FROM
                  	defect_transactions AS dt 
                  WHERE
                  dt.dt_wi_no = '$WI' 
                  AND dt.dt_item_cd = '$ITEM' 
                  AND dt.dt_seq_no = '$SEQ' 
                  AND dt.dt_lot_no = '$LOT' 
                  AND dt.pwi_id = '$PWIID' 
                  AND dt.dt_id BETWEEN '$ST' 
                  AND '$ET' AND dt.dt_type = '$TYPE' AND dt.dt_status_flg != 5
                GROUP BY
                dt.dt_line_cd ,
                  dt.dt_item_type ,
                  dt.dt_type ,
                  dt.dt_seq_no ,
                  dt.pwi_id 
    ";
    $query = $this->db->query($qry_inp);
    $result = $query->result_array();
    return $result;
  }
}
