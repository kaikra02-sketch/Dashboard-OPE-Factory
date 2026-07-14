
$(document).ready(function () {
    localStorage.clear();
    var tblReportFa = $('#tblReportFa').DataTable({
        "ajax": {
            "url": "../report/getReportFA",
            "dataType": 'Json',
            "data": function (d) {
                console.log(d);
                d.selMonth = $("#selMonth").val();
            },
            // "destroy": true,
            beforeSend: function () {
                $(".wrapper").attr('style', 'display');
            },
            error: function (request, status, error) {
                alert("Error");
            },
            complete: function () {
                $(".wrapper").attr('style', 'display:none');
            },
        },
        "columns": [
            {
                "data": "NO"
            },
            {
                "data": "rp_name_file"
            },
            {
                "data": "rp_size_file",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                            data = '<span style="margin-top: -2%;" class="menu-icon tf-icons bx bxs-file-doc"></span><span style="font-weight:700;">'+ (row.rp_size_file / 1000) +' MB</span>';
                    }
                    return data;
                }
            },
            {
                "data": "rp_created_date"
            },
            {
                "data": "rp_updated_date"
            },
            {
                "data": "NO",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                            data = `<a href="http://192.168.161.207/${row.rp_path_file}.xlsx" download>
                                <button type="button" class="btn btn-icon btn-secondary" style="background-color: #e36319;border-color: #e36319;box-shadow: 0 0.125rem 0.25rem 0 rgb(227 99 25 / 51%);" ><span class="tf-icons bx bxs-download"></span></button>
                            </a>`;
                    }
                    return data;
                }
            },
        ],
    });
    var tblReportFaAccumulate = $('#tblReportFaAccumulate').DataTable({
        "ajax": {
            "url": "../report/getReportFAAccumlate",
            "dataType": 'Json',
            "data": function (d) {
                console.log(d);
                d.selMonthAccum = $("#selMonthAccum").val();
            },
            // "destroy": true,
            beforeSend: function () {
                $(".wrapper").attr('style', 'display');
            },
            error: function (request, status, error) {
                alert("Error");
            },
            complete: function () {
                $(".wrapper").attr('style', 'display:none');
            },
        },
        "columns": [
            {
                "data": "NO"
            },
            {
                "data": "rp_name_file"
            },
            {
                "data": "rp_size_file",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                            data = '<span style="margin-top: -2%;" class="menu-icon tf-icons bx bxs-file-doc"></span><span style="font-weight:700;">'+ (row.rp_size_file / 1000) +' MB</span>';
                    }
                    return data;
                }
            },
            {
                "data": "rp_created_date"
            },
            {
                "data": "rp_updated_date"
            },
            {
                "data": "NO",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                            data = `<a href="http://192.168.161.207/${row.rp_path_file}.xlsx" download>
                                <button type="button" class="btn btn-icon btn-secondary" style="background-color: #e36319;border-color: #e36319;box-shadow: 0 0.125rem 0.25rem 0 rgb(227 99 25 / 51%);" ><span class="tf-icons bx bxs-download"></span></button>
                            </a>`;
                    }
                    return data;
                }
            },
        ],
    });
    
    var tblReportFaMan = $('#tblReportFaMan').DataTable({
        "ajax": {
            "url": "../report/getReportFAMan",
            "dataType": 'Json',
            "data": function (d) {
                console.log(d);
                d.selMonthMan = $("#selMonthMan").val();
            },
            // "destroy": true,
            beforeSend: function () {
                $(".wrapper").attr('style', 'display');
            },
            error: function (request, status, error) {
                alert("Error");
            },
            complete: function () {
                $(".wrapper").attr('style', 'display:none');
            },
        },
        "columns": [
            {
                "data": "NO"
            },
            {
                "data": "rp_name_file"
            },
            {
                "data": "rp_size_file",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                            data = '<span style="margin-top: -2%;" class="menu-icon tf-icons bx bxs-file-doc"></span><span style="font-weight:700;">'+ (row.rp_size_file / 1000) +' MB</span>';
                    }
                    return data;
                }
            },
            {
                "data": "rp_created_date"
            },
            {
                "data": "rp_updated_date"
            },
            {
                "data": "NO",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                            data = `<a href="http://192.168.161.207/${row.rp_path_file}.xlsx" download>
                                <button type="button" class="btn btn-icon btn-secondary" style="background-color: #e36319;border-color: #e36319;box-shadow: 0 0.125rem 0.25rem 0 rgb(227 99 25 / 51%);" ><span class="tf-icons bx bxs-download"></span></button>
                            </a>`;
                    }
                    return data;
                }
            },
        ],
    });
});
function selReportAccum () {
    $('#tblReportFaAccumulate').DataTable().clear().draw();
    $('#tblReportFaAccumulate').DataTable().ajax.reload();
    return false;
}
function selReportMan () {
    // alert($("#selMonthMan").val());
    $('#tblReportFaMan').DataTable().clear().draw();
    $('#tblReportFaMan').DataTable().ajax.reload();
    return false;
}
function selReportDaily () {
    $('#tblReportFa').DataTable().clear().draw();
    $('#tblReportFa').DataTable().ajax.reload();
    return false;
}
async function dailyFaReport() {
    $(".wrapper").attr('style', 'display');
    var department = $("#selectDepartment").val();
    var dateStart = $("#dateDaily").val();
    const formData = new FormData();
    formData.append('dateStart', dateStart);
    formData.append('department', department);
    const response = await fetch(`http://192.168.161.207/excel_gen/report/Fa_report_daily_test`, {
        method: "POST",
        body: formData,
    })
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '');
    a.href = url;
    a.download = `FA_DAILY_${department}_${dateStart}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    $(".wrapper").attr('style', 'display:none');
};
async function accum() {
    $(".wrapper").attr('style', 'display');
    var departmentAcc = $("#selectDepartmentAcc").val();
    var dateStart = $("#dateStart").val();
    var dateEnd = $("#dateEnd").val();

    const formDatast = new FormData();
    const formDataed = new FormData();
    formDatast.append('dateStart', dateStart);
    formDatast.append('dateEnd', dateEnd);
    formDatast.append('departmentAcc', departmentAcc);
    const response = await fetch(`http://192.168.161.207/excel_gen/report/Fa_weekly_new`, {
        method: "POST",
        body: formDatast,

    })
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '');
    a.href = url;
    a.download = `FA_ACCUM_${departmentAcc}_${dateStart}-${dateEnd}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    $(".wrapper").attr('style', 'display:none');
}
async function accumMan() {
    $(".wrapper").attr('style', 'display');
    var departmentMan = $("#selectDepartmentMan").val();
    var dateStartSumMan = $("#dateStartMan").val();
    var dateEndSumMan = $("#dateEndMan").val();
    const formDatast = new FormData();
    const formDataed = new FormData();
    formDatast.append('dateStartSumMan', dateStartSumMan);
    formDatast.append('dateEndSumMan', dateEndSumMan);
    formDatast.append('departmentMan', departmentMan);
    const response = await fetch(`http://192.168.161.207/excel_gen/report/Fa_man`, {
        method: "POST",
        body: formDatast,
    })
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '');
    a.href = url;
    a.download = `FA_ACCUMULATE_MAN_${departmentMan}_${dateStartSumMan}-${dateEndSumMan}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    $(".wrapper").attr('style', 'display:none');
}
// $(".wrapper").attr('style', 'display:none');
