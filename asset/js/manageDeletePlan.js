$(document).ready(function () {     
   localStorage.clear();
   planDelete();
    new $.fn.dataTable.FixedHeader(tblPlanDelete, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    }); 
    $('select[name="selDepartment"]').on('change', function () {
        var depCD = $(this).val();
        $.ajax({
            type: "POST",
            url: "../master/lineSelect",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function (data) {
                $('select[name="selLineCode"]').empty();
                // $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
    setInterval(planDelete, 2 * 60 * 1000);
})
function planDelete () {
    // alert();
    var tblPlanDelete = $('#tblPlanDelete').DataTable({
        destroy: true,
        "ajax": {
            "url": "../plan/selectProductionPlan",
            "dataSrc": 'data',
            "data": function (d) {
                d.selStartDate = $("#selStartDate").val();
                d.selDepartment = $("#selDepartment").val();
                d.selLineCode = $("#selLineCode").val();
            },
            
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
        "columns": [{
            "data": "PD"
        },
        {
            "data": "LINE_CD"
        },
        {
            "data": "WORK_ODR_DLV_DATE"
        },
        {
            "data": "ITEM_CD"
        },
        {
            "data": "MODEL"
        },
        {
            "data": "remain_plan"
        },
        {
            "data": "WI"
        },
        {
            "data": "PD",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.LINE_CD_STR === 'K1') {
                        if (row.del_flg === '0') {
                            if (row.PRD_COMP_FLG === '1') {
                                row = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time-five" style="margin-top:-4px;"></i>Production</span>';
                            } else {
                                row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-alarm-off" style="margin-top:-4px;"></i>NOT PRODUCTION</span>';
                            }
                        }
                    } else {
                        if (row.del_flg === '0') {
                            if (row.PRD_COMP_FLG === '1') {
                                row = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time-five" style="margin-top:-4px;">Production</span>';
                            } else {
                                row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-alarm-off" style="margin-top:-4px;"></i>NOT PRODUCTION</span>';
                            }
                        }
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "PD",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.LINE_CD_STR === 'K1') {
                        if (row.del_flg === '0') {
                            if (row.PRD_COMP_FLG === '1') {
                                row = '';
                            } else {
                                row = '<button type="button" class="btn btn-danger me-2" style="font-weight:700;" id="btnDeletePlan" data-bs-toggle="modal" data-bs-target="#mdlDeletePlan" onclick = manageDeletePlan(' + row.WI + '); ><span class="menu-icon tf-icons bx bx-trash" style="margin-top: -4px;"></span>Delete</button>';
                            }
                        }
                    } else {
                        if (row.del_flg === '0') {
                            if (row.PRD_COMP_FLG === '1') {
                                row = '';
                            } else {
                                row = '<button type="button" class="btn btn-danger me-2" style="font-weight:700;" id="btnDeletePlan" data-bs-toggle="modal" data-bs-target="#mdlDeletePlan" onclick = manageDeletePlan(' + row.WI + '); ><span class="menu-icon tf-icons bx bx-trash" style="margin-top: -4px;"></span>Delete</button>';
                            }
                        }
                    }
                    data = row;
                }
                return data;
            },
        },
        ],
    });
}
$('#btnSearchPlanDelete').click(function (e) {
    
    $('#tblPlanDelete').DataTable().clear().draw();
    $('#tblPlanDelete').DataTable().ajax.reload();
    return false;
});
function manageDeletePlan(wi) {
    $("#selDescription").val("");
    $('#wi').html('<input type="text" name="inpWi" id="inpWi" value="' + wi + '" hidden/>');
}
function deletePlanRecord() {
    if ($("#selDescription").val() == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessfully!',
            text: 'Please select description.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to delete Plan!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, Delete it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../plan/deletePlanProduction",
                    dataSrc: "data",
                    data: {
                        inpWi: $("#inpWi").val(),
                        selDescription: $("#selDescription").val(),
                    },
                    beforeSend: function () {
                        $(".wrapper").attr('style', 'display');
                    },
                    error: function (request, status, error) {
                        alert("Error");
                    },
                    complete: function () {
                        $(".wrapper").attr('style', 'display:none');
                    },
                    success: function (data) {
                        Swal.fire({
                            icon: 'success',
                            title: 'Successfully!',
                            text: 'Your data has been updated.',
                            customClass: {
                                confirmButton: 'btn btn-success'
                            }
                        });
                        $("#mdlDeletePlan").modal('hide');
                        $("#tblPlanDelete").DataTable().ajax.reload(null, false);
                    }
                });
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                Swal.fire({
                    title: 'Cancelled',
                    text: 'Your data has not been updated.',
                    icon: 'error',
                    customClass: {
                        confirmButton: 'btn btn-success'
                    }
                });
            }
        })
    }
}