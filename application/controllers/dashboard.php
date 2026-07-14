
<?php
defined('BASEPATH') or exit('No direct script access allowed');
class dashboard extends CI_controller
{
	function __construct()
	{
		parent::__construct();
	}
	public function Index() 	
	{	
		$data['department'] = $this->input->get('PD');
		// var_dump($data['department']); exit();
		// $data['javascript'] = "<script src='../dashboardOEE/asset/js/dashboardOEE.js'></script>";
		$ti['Tial']= "TBKK | DASHBOARD OEE";
		$this->load->view('header',$ti);
		$this->load->view('dashboard/dashboardOEE',$data);
		$this->load->view('footer');
	}
	public function logout()
	{
		$this->session->unset_userdata('emp_id');
		$this->session->sess_destroy();
		redirect('login');
	}
	public function dashboardDataFA()
	{
		// $this->main_model->CheckSession();
		$menu['inpusername'] = $this->session->userdata('username');
		$menu['resUsername'] = $this->main_model->selectUser($menu['inpusername']);
		$menu['resPermission'] = $this->main_model->selectPer($menu['inpusername']);
		$data['javascript'] = "<script src='../asset/js/dashboard.js'></script>";
		$ti['Tial'] = "FA | DASHBOARD DATA FA";
		$this->load->view('header', $ti);
		$this->load->view('menu', $menu);
		$this->load->view('dashboard/main',$data);
		$this->load->view('footer',$data);
	}
	public function dashboardProduction()
	{
		// $this->main_model->CheckSession();
		$menu['inpusername'] = $this->session->userdata('username');
		$menu['resUsername'] = $this->main_model->selectUser($menu['inpusername']);
		$menu['resPermission'] = $this->main_model->selectPer($menu['inpusername']);
		$data['javascript'] = "<script src='../asset/js/dashboardProduction.js'></script>";
		$data['selDept'] = $this->main_model->selectDept($this->session->userdata('log_id'));
		$deptSelect = $data['selDept'][0]['sec_name'];
		$data['deptSl'] = $deptSelect;
		$ti['Tial'] = "FA | DASHBOARD PRODUCTION";
		$this->load->view('header', $ti);
		$this->load->view('menu', $menu);
		$this->load->view('dashboard/dashboardProduction',$data);
		$this->load->view('footer',$data);
	}
	public function selDataProduction() {
		$department = $this->input->post('data');
		$result = $this->main_model->selDataProduction($department);
		echo json_encode($result);
	}
	public function selPictureEmp() {
		$department = $this->input->post('data');
		$result = $this->main_model->selPictureEmp($department);
		echo json_encode($result);
	}
	public function selDataProductionDetail() {
		$department = $this->input->post('data');
		$result = $this->main_model->selDataProductionDetail($department);
		echo json_encode($result);
	}
	
}
?>