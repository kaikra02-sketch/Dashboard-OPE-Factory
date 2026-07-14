$(document).ready(function () {
    localStorage.clear();
    var tblIssueProduction = $('#tblIssueProduction').DataTable({
        "ajax": {
            "url": "../leader/selectProductionRemain",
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
            "data": "LINE_CD"
        },
        {
            "data": "WORK_ODR_DLV_DATE"
        },
        {
            "data": "ITEM_CD"
        },
        {
            "data": "QTY"
        },
        {
            "data": "ACT_QTY"
        },
        {
            "data": "REMAIN",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.REMAIN == 0) {
                        row = '<div>' + row.QTY + '</div>';
                    } else {
                        row = '<div>' + row.REMAIN + '</div>';
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "WI",
        },
        {
            "data": "WI",
            "render": function (data, type, row, meta) {
                var seq = row.SEQ_NO;
                if (type === 'display') {
                    if (row.ITEM_CD === null) {
                        row = '<div></div>';
                    } else {
                        row = '<button type="button" class="btn btn-success me-2" style="font-weight:700;" id="btnAddActual" data-bs-toggle="modal" data-bs-target="#mdlAddActual" onclick = manageActualIssue(' + row.WI + '); ><span class="menu-icon tf-icons bx bxs-message-square-add" style="margin-top: -4px;"></span>Issue Actual</button>'
                        // row = '<button style="background: #43a1b0;border: 2px;solid #43a1b0;font-size: 11px;font-weight: 7s00;" class="cpc-atc-button1"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_edit" onclick = issue_actual(' + row.WI + '); >REGISTER ACT</button>'
                        row += '<input type="text" id="seq_noo" name="seq_noo" value="' + seq + '" hidden> ';
                    }
                    data = row;
                }
                return data;
            },
        },
        ],
    });
    new $.fn.dataTable.FixedHeader(tblIssueProduction, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
    $('select[name="selDepartment"]').on('change', function () {
        var depCD = $(this).val();
        $.ajax({
            type: "POST",
            url: "../leader/selectLineUserIssue",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function (data) {
                // console.log(data);
                $('select[name="selLineCode"]').empty();
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
    var todayDate = new Date().toISOString().slice(0, 10);
    var todayTime = new Date().toTimeString().slice(0, 8);
    var datecurrent = todayDate + ' ' + todayTime;
    if (datecurrent >= todayDate + " 08:00:00" && datecurrent <= todayDate + " 23:59:59") {
        if (datecurrent >= todayDate + " 08:00:00" && datecurrent <= todayDate + " 17:00:00") {
            $("#selShiftCode").html('<option value="" disabled="" selected="">-- Please select shift --</option><option value="A">A : 08:00 - 17:00</option><option value="P">P : 08:00 - 20:00</option>');
        } else if (datecurrent >= todayDate + " 17:00:00" && datecurrent <= todayDate + " 20:00:00") {
            $("#selShiftCode").html('<option value="" disabled="" selected="">-- Please select shift --</option><option value="P">P : 08:00 - 20:00</option><option value="S">S : 17:00 - 02:00</option>');
        } else {
            $("#selShiftCode").html('<option value="" disabled="" selected="">-- Please select shift --</option><option value="S">S : 17:00 - 02:00</option><option value="B">B : 20:00 - 05:00</option></option><option value="Q">Q : 20:00 - 08:00</option>');
        }
    } else {
        if (datecurrent <= todayDate + " 02:00:00") {
            $("#selShiftCode").html('<option value="" disabled="" selected="">-- Please select shift --</option><option value="S">S : 17:00 - 02:00</option><option value="B">B : 20:00 - 05:00</option></option><option value="Q">Q : 20:00 - 08:00</option>');
        } else if (datecurrent <= todayDate + " 05:00:00") {
            $("#selShiftCode").html('<option value="" disabled="" selected="">-- Please select shift --</option><option value="B">B : 20:00 - 05:00</option></option><option value="Q">Q : 20:00 - 08:00</option>');
        } else if (datecurrent <= todayDate + " 08:00:00") {
            $("#selShiftCode").html('<option value="" disabled="" selected="">-- Please select shift --</option><option value="Q">Q : 20:00 - 08:00</option>')
        }
    }
    var input = document.getElementById("inpWorkerId");
    input.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            var inpWorkerId = $("#inpWorkerId").val();
            var countNo = 1;
            var checkUserid = $("#inpWorkerIdcheck" + inpWorkerId.toUpperCase() + "").val();
            var no = $("#stff").val();
            // if () {
            // } else {
            $.ajax({
                type: "POST",
                url: "../leader/checkUser",
                data: {
                    inpWorkerId: inpWorkerId,
                },
                dataType: 'json',
                cache: false,
                success: function (data) {
                    var inUser = $('.add input').val();
                    $.each(data, function (key, value) {
                        if (value == "") {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessfully',
                                text: 'Please fill worker ID.',
                            })
                            $('#inpWorkerId').val("");
                        } else if (inUser == '') {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessfully!',
                                text: 'Your worker ID does not permission.',
                            })
                            $('#inpWorkerId').val("");
                        } else {
                            $.each(data, function (key, value) {
                                var id_user = value[0].sau_username;
                                if (checkUserid == id_user) {
                                    Swal.fire({
                                        icon: 'warning',
                                        title: 'Data Duplicate!',
                                        text: 'Worker ID duplicate!.',
                                    })
                                    $('#inpWorkerId').val("");
                                } else if (id_user = "") {
                                    Swal.fire({
                                        icon: 'warning',
                                        title: '',
                                        text: '',
                                    })
                                } else {
                                    var id_user = value[0].sau_username;
                                    $('.contacts').append('<div class="contact" id="contactUser"><img style="width: 45px;height: 45px;border-radius: 50%;" src="http://192.168.161.207/tbkk_shopfloor_sys_design/asset/img_emp/' + value[0].sau_username + '.jpg" onerror="this.onerror=null; this.src="../asset/img_emp/login.png"><label style="margin-left:8px;">' + $('.add input').val() + ' | '+ value[0].sau_fname +' '+ value[0].sau_lname +'</label></section><input type="text" name="inpWorkerIdcheck[]" id="inpWorkerIdcheck' + id_user + '" value="' + id_user + '" hidden></div>');
                                }
                            })
                        }
                        countNo != no;
                        $("#cntWorker").html('<input type="text" name="cntWorkerNo" id="cntWorkerNo" value="' + countNo + '"/>' + countNo + '');
                        $('#inpWorkerId').val("");
                    })
                }
            });
            // }
        }
    });
    $('.add a').click(function () {
        var inpWorkerId = $("#inpWorkerId").val();
        var countNo = 1;
        var checkUserid = $("#inpWorkerIdcheck" + inpWorkerId.toUpperCase() + "").val();
        var no = $("#stff").val();
        $.ajax({
            type: "POST",
            url: "../leader/checkUser",
            data: {
                inpWorkerId: inpWorkerId,
            },
            dataType: 'json',
            cache: false,
            success: function (data) {
                var inUser = $('.add input').val();
                $.each(data, function (key, value) {
                    if (value == "") {
                        Swal.fire({
                            icon: 'warning',
                            title: 'Unsuccessfully',
                            text: 'Please fill worker ID.',
                        })
                        $('#inpWorkerId').val("");
                    } else if (inUser == '') {
                        Swal.fire({
                            icon: 'warning',
                            title: 'Unsuccessfully!',
                            text: 'Your worker ID does not permission.',
                        })
                        $('#inpWorkerId').val("");
                    } else {
                        $.each(data, function (key, value) {
                            var id_user = value[0].sau_username;
                            if (checkUserid == id_user) {
                                Swal.fire({
                                    icon: 'warning',
                                    title: 'Data Duplicate!',
                                    text: 'Worker ID duplicate!.',
                                })
                                $('#inpWorkerId').val("");
                            } else if (id_user = "") {
                                Swal.fire({
                                    icon: 'warning',
                                    title: '',
                                    text: '',
                                })
                            } else {
                                var id_user = value[0].sau_username;
                                $('.contacts').append('<div class="contact" id="contactUser"><img style="width: 45px;height: 45px;border-radius: 50%;" src="http://192.168.161.207/tbkk_shopfloor_sys_design/asset/img_emp/' + value[0].sau_username + '.jpg" onerror="this.onerror=null; this.src="../asset/img_emp/login.png"><label style="margin-left:8px;">' + $('.add input').val() + '</label></section><input type="text" name="inpWorkerIdcheck[]" id="inpWorkerIdcheck' + id_user + '" value="' + id_user + '" hidden></div>');
                            }
                        })
                    }
                    countNo != no;
                    $("#cntWorker").html('<input type="text" name="cntWorkerNo" id="cntWorkerNo" value="' + countNo + '"/>' + countNo + '');
                    $('#inpWorkerId').val("");
                })
            }
        });
    })
});
$('#btnSearchPlanRemainIssue').click(function (e) {
    $('#tblIssueProduction').DataTable().clear().draw();
    $('#tblIssueProduction').DataTable().ajax.reload();
    return false;
});
function manageActualIssue(wi) {
    $("#shwDetailIssue").attr('style', 'display: none');
    $("#selShiftCode").val("");
    $("#inpActualQty").val("");
    $("#inpPlanQty").val("");
    $("#inpDiffQty").val("");
    $("#selStartDateActual").val("");
    $("#selStartTimeActual").val("");
    $("#selEndDateActual").val("");
    $("#selEndTimeActual").val("");
    var wi = wi;
    $.ajax({
        type: "POST",
        url: "../leader/selectWI",
        data: {
            wi: wi
        },
        dataType: 'json',
        cache: false,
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
            $.each(data, function (key, value) {
                var diff = Math.abs(value.REMAIN);
                var planQtyTotal = value.REMAIN;
                var qtyTotal = value.QTY;
                $("#shwDetailPlan").html('<i class="bx bxs-info-circle me-2" style="margin-top:-4px;margin-left: 0px;"></i></i><span style="font-size: 18px;">LINE CD : <span style="color: #0e386e;font-weight: 800;font-size: 18px;"> ' + value.LINE_CD + ' </span> </span>&nbsp&nbsp<span style="font-size: 18px;">ITEM CD : <span style="color: #0e386e;font-weight: 800;font-size: 18px;"> ' + value.ITEM_CD + ' </span> </span>&nbsp&nbsp<span style="font-size: 18px;">WI : <span style="color: #0e386e;font-weight: 800;font-size: 18px;" > ' + value.WI + ' </span> </span> <span style="font-size: 18px;">&nbsp&nbsp SNP : <span style="color: #0e386e;font-weight: 800;font-size: 18px;"> ' + value.PS_UNIT_NUMERATOR + ' </span> </span>')

                $("#inpWi").val(value.WI);
                // var days = 2;
                // var result = new Date(new Date(todayDate).setDate(new Date(todayDate).getDate() - days));
                // $("#startDated").html('<input class="form-date__input" style="font-weight: 600;font-size: 15px;border-radius: 5px;height: 32px;color: #3c3c3c;padding: 10px;width: 100%;border: 1px solid white;" type="date" id="Startdate" name="Startdate"  value="' + todayDate + '">');
                // $("#endDated").html('<input class="form-date__input" style="font-weight: 600;font-size: 15px;border-radius: 5px;height: 32px;color: #3c3c3c;padding: 10px;width: 100%;border: 1px solid white;" type="date" id="Enddatee" name="Enddatee"  value="' + todayDate + '">');
                if (planQtyTotal == 0) {
                    $("#showPlanqty").html('<input type="text" name="planqtyy" id="planqtyy" style="margin-top: -2%;" value="'+ qtyTotal +'" hidden /><input type="text" class="form-control" id="inpPlanQty" name="inpPlanQty" style="margin-bottom: 10px;font-size: 19px;text-align: right;font-weight: 800;" aria-describedby="floatingInputHelp" value="' + qtyTotal + '" disabled/><label for="floatingInput" style="font-size: 20px;">Plan QTY.</label>');
                    $("#inpDiffQty").val("-" + qtyTotal);
                } else if (planQtyTotal != 0) {
                    $("#showPlanqty").html('<input type="text" name="planqtyy" id="planqtyy" style="margin-top: -2%;" value="'+ planQtyTotal +'" hidden /><input type="text" class="form-control" id="inpPlanQty" name="inpPlanQty" style="margin-bottom: 10px;font-size: 19px;text-align: right;font-weight: 800;" aria-describedby="floatingInputHelp" value="' + planQtyTotal + '" disabled/><label for="floatingInput" style="font-size: 20px;">Plan QTY.</label>');
                    $("#inpDiffQty").val("-" + diff);
                }
                // $("#partno").html('<h4 id="partno" name="partno" style="text-align: right;font-weight: 600; color: #00ff95;">' + value.ITEM_CD + '</h4>');
                // $("#model").html('<h4 id="model" name="model" style="text-align: right;font-weight: 600; color: #00ff95;">' + value.MODEL + '</h4>');
                // $("#seqno").html('<h4 id="seqno" name="seqno" style="text-align: right;font-weight: 600; color: #00ff95;">' + value.SEQ_NO + '</h4>');
                // $("#seqno1").html('<input type="text" id="seqNo" name="seqNo" value="' + value.SEQ_NO + '" style="color:#ff9900;" hidden>');
            });
        }
    });

    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();
    document.getElementById("contactUser").remove();  
}
function sumActualDiff(actualData) {
    var planQty = $("#inpPlanQty").val();
    var diffQty = $("#inpPlanQty").val();
    if (parseInt(actualData) > parseInt(planQty) || parseInt(actualData) < 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Actual Incorrect',
            text: 'Please check data plan or actual again.',
        })
        var diffQty = $("#inpPlanQty").val();
        $("#inpDiffQty").val("-" + diffQty);
        $("#inpActualQty").val("");
    } else if (parseInt(actualData) < parseInt(planQty) || parseInt(actualData) > 0) {
        
        var diffQtytotal = Math.abs(diffQty);
        // console.log(diffQtytotal);
        var totalDiff = actualData - Math.abs(diffQty);
        $("#inpDiffQty").val(totalDiff);
        $("#inpPlanQty").val(planQty);
        // alert(totalDiff);
        // alert(planQty);
    } else {
        Swal.fire({
            icon: 'warning',
            title: 'Data Actual Incorrect',
            text: 'Please check data plan or actual again.',
        })
        $("#inpActualQty").val("");
    }
}
function enableDetailIssue(selShift) {
    $(document).ready(function () {
        $("#shwDetailIssue").attr('style', 'display: flex');
        var todayDate = new Date().toLocaleDateString('en-CA').slice(0, 10);
        var todayTime = new Date().toTimeString().slice(0, 8);
        // alert(todayDate + ' ' + todayTime);
        var curTime = new Date().toTimeString().slice(0, 5);
        // alert(curTime);
        var datecurrent = todayDate + ' ' + todayTime;
        if (selShift == "A") {
            var days = 2;
            var todayDate = new Date().toISOString().slice(0, 10);
            $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + todayDate + '" max="' + todayDate + '" value="' + todayDate + '">');
            $("#shwEndDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selEndDateActual" name="selEndDateActual" min="' + todayDate + '" max="' + todayDate + '" value="' + todayDate + '">');
            $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" placeholder="Enter time" min="08:01" max="16:59" onchange= checkTime(this.value) />');
            $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="08:01" max="16:59" onchange= checkTime(this.value) />');
            document.getElementById("selStartTimeActual").defaultValue = "08:01";
            document.getElementById("selEndTimeActual").defaultValue = "16:59";
        } else if (selShift == "B") {
            var todayDate = new Date().toISOString().slice(0, 10);
            var tomorrowDate = new Date(todayDate);
            tomorrowDate.setDate(tomorrowDate.getDate() + 1);
            var tomorrowDate = tomorrowDate.toISOString().slice(0, 10);
            $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + todayDate + '">');
            $("#shwEndDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selEndDateActual" name="selEndDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + tomorrowDate + '">');
            $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" placeholder="Enter time" min="20:01" max="04:59" onchange= checkTime(this.value) />');
            $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="20:01" max="04:59" onchange= checkTime(this.value) />');
            document.getElementById("selStartTimeActual").defaultValue = "20:01";
            document.getElementById("selEndTimeActual").defaultValue = "04:59";
        } else if (selShift == "P") {
            var todayDate = new Date().toISOString().slice(0, 10);
            $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + todayDate + '" max="' + todayDate + '" value="' + todayDate + '">');
            $("#shwEndDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selEndDateActual" name="selEndDateActual" min="' + todayDate + '" max="' + todayDate + '" value="' + todayDate + '">');
            $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" placeholder="Enter time" min="08:01" max="19:59" onchange= checkTime(this.value) />');
            $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="08:01" max="19:59" onchange= checkTime(this.value) />');
            document.getElementById("selStartTimeActual").defaultValue = "08:01";
            document.getElementById("selEndTimeActual").defaultValue = "19:59";
        } else if (selShift == "Q") {
            var tomorrowDateSp = new Date(todayDate);
            // alert(todayDate);
            tomorrowDateSp.setDate(tomorrowDateSp.getDate() - 1);
            var tomorrowDateSp = tomorrowDateSp.toISOString().slice(0, 10);
            var todayDate = new Date().toISOString().slice(0, 10);
            var tomorrowDate = new Date(todayDate);
            tomorrowDate.setDate(tomorrowDate.getDate() + 1);
            var tomorrowDate = tomorrowDate.toISOString().slice(0, 10);
            var time = new Date().toLocaleTimeString('en-US', {
                hour12: false,
                hour: "numeric",
                minute: "numeric"
            });
            if (time >= "07:00" && time <= "08:00") {
                $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + tomorrowDateSp + '" max="' + todayDate + '" value="' + tomorrowDateSp + '" onchange= checkTime(this.value)>');
                $("#shwEndDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selEndDateActual" name="selEndDateActual" min="' + tomorrowDateSp + '" max="' + todayDate + '" value="' + todayDate + '" onchange= checkTime(this.value)>');
                $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" onchange= checkTime(this.value) />');
                $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" onchange= checkTime(this.value) />');
                document.getElementById("selStartTimeActual").defaultValue = "20:01";
                document.getElementById("selEndTimeActual").defaultValue = "07:59";
            } else {
                var todayTime = $("#selStartTimeActual").val() + ":00";
                var endTime = $("#selEndTimeActual").val() + ":00";
                if (endTime <= todayTime) {
                    $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + todayDate + '" onchange= checkTime(this.value)>');
                    $("#shwEndDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selEndDateActual" name="selEndDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + tomorrowDate + '" onchange= checkTime(this.value)>');
                    $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" onchange= checkTime(this.value) />');
                    $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" onchange= checkTime(this.value) />');
                    document.getElementById("selStartTimeActual").defaultValue = "20:01";
                    document.getElementById("selEndTimeActual").defaultValue = "07:59";
                } else {
                    $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + todayDate + '" onchange= checkTime(this.value)>');
                    $("#shwEndDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selEndDateActual" name="selEndDateActual" min="' + todayDate + '" max="' + todayDate + '" value="' + todayDate + '" onchange= checkTime(this.value)>');
                    $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" onchange= checkTime(this.value) />');
                    $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" onchange= checkTime(this.value) />');
                    document.getElementById("selStartTimeActual").defaultValue = "20:01";
                    document.getElementById("selEndTimeActual").defaultValue = "07:59";
                }
            }
        } else if (selShift == "S") {
            var todayDate = new Date().toISOString().slice(0, 10);
            var tomorrowDate = new Date(todayDate);
            tomorrowDate.setDate(tomorrowDate.getDate() + 1);
            var tomorrowDate = tomorrowDate.toISOString().slice(0, 10);
            $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + todayDate + '">');
            $("#shwEndDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selEndDateActual" name="selEndDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + tomorrowDate + '">');
            $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" id="sttime" name="sttime" onchange= checkTime(this.value) />');
            $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" id="endtime" name="endtime" onchange= checkTime(this.value) />');
            document.getElementById("selStartTimeActual").defaultValue = "17:01";
            document.getElementById("selEndTimeActual").defaultValue = "01:59";
        }
    });
}
function checkTime(time) {
    if ($("#selShiftCode").val() == 'A') {
        if (time <= '08:00:00' || time >= '17:00:00') {
            Swal.fire({
                icon: 'warning',
                title: 'Time Incorrect',
                text: 'Please check shift or time!.',
            })
            $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" placeholder="Enter time" min="08:01" max="16:59" onchange= checkTime(this.value) />');
            $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="08:01" max="16:59" onchange= checkTime(this.value) />');
            document.getElementById("selStartTimeActual").defaultValue = "08:01";
            document.getElementById("selEndTimeActual").defaultValue = "16:59";
        }
    } else if ($("#selShiftCode").val() == 'P') {
        if (time <= '08:00:00' || time >= '20:00:00') {
            Swal.fire({
                icon: 'warning',
                title: 'Time Incorrect',
                text: 'Please check shift or time!.',
            })
            $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" placeholder="Enter time" min="08:01" max="16:59" onchange= checkTime(this.value) />');
            $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="08:01" max="19:59" onchange= checkTime(this.value) />');
            document.getElementById("selStartTimeActual").defaultValue = "08:01";
            document.getElementById("selEndTimeActual").defaultValue = "19:59";
        }
    } else if ($("#selShiftCode").val() == 'Q') {
        var prdStartDate = $("#selStartDateActual").val();
        var prdEndDate = $("#selEndDateActual").val();

        var todayDate = new Date().toISOString().slice(0, 10);

        var todayTime = $("#selStartTimeActual").val() + ":00";
        var endTime = $("#selEndTimeActual").val() + ":00";
        var todayTimeCurrent = new Date().toTimeString().slice(0, 5);
        if (prdStartDate == prdEndDate) {
            // alert(endTime + ' > ' + todayTime);
            var tomorrowDate = new Date(prdStartDate);
            tomorrowDate.setDate(tomorrowDate.getDate() + 1);
            var tomorrowDate = tomorrowDate.toISOString().slice(0, 10);

            var tomorrowDateDes = new Date(prdStartDate);
            tomorrowDateDes.setDate(tomorrowDateDes.getDate() - 1);
            var tomorrowDateDes = tomorrowDateDes.toISOString().slice(0, 10);
            if (endTime > todayTime) {
            } else {
                Swal.fire({
                    icon: 'warning',
                    title: 'Time Incorrect',
                    text: 'Please check production start time!.',
                })
                $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + todayDate + '" onchange= checkTime(this.value)>');
                $("#shwEndDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selEndDateActual" name="selEndDateActual" min="' + todayDate + '" max="' + tomorrowDate + '" value="' + tomorrowDate + '" onchange= checkTime(this.value)>');
            }
        } else if (endTime > todayTime) {
            $("#shwStartDate").html('<input date-range-picker class="form-control date-picker" type="date" id="selStartDateActual" name="selStartDateActual" min="' + todayDate + '" max="' + todayDate + '" value="' + todayDate + '" onchange= checkTime(this.value)>');
            $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="20:01" max="07:59" onchange= checkTime(this.value) />');
            // alert("wow");
        } else if (todayTime > endTime && endTime > '08:00:00') {
            Swal.fire({
                icon: 'warning',
                title: 'Time Incorrect',
                text: 'Please check production end time!.',
            })
            $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" placeholder="Enter time" min="20:01" max="07:59" onchange= checkTime(this.value) />');
            $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="20:01" max="07:59" onchange= checkTime(this.value) />');
            document.getElementById("selStartTimeActual").defaultValue = "20:01";
            document.getElementById("selEndTimeActual").defaultValue = "07:59";
        } else if (prdStartDate < prdEndDate && endTime > '20:00:00' && todayTime < endTime) {
            Swal.fire({
                icon: 'warning',
                title: 'Time Incorrect',
                text: 'Please check production end date!.',
            })
        }
        // } else {
        //     Swal.fire({
        //         icon: 'warning',
        //         title: 'Time Incorrect',
        //         text: 'Please check time current!.',
        //     })
        //         $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="20:01" max="07:59" onchange= checkTime(this.value) />');
        //         document.getElementById("selEndTimeActual").defaultValue = todayTimeCurrent;
        // }
        // alert(todayTime);
        // var datecurrent = todayDate + ' ' + todayTime;
        // alert($("#selStartDateActual").val() + ' ' + todayTimeCurrent + ' > ' + todayDate + ' ' + todayTime);
        // alert($("#selEndDateActual").val() + ' ' + endTime);
        // alert(todayDate + ' ' + endTime);
        // alert('23:59:59');
        // if (todayTime <= '20:00:00') {
        //     Swal.fire({
        //         icon: 'warning',
        //         title: 'Time Incorrect',
        //         text: 'Please check production start time!.',
        //     })
        //     $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" placeholder="Enter time" min="20:01" max="07:59" onchange= checkTime(this.value) />');
        //     $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="20:01" max="07:59" onchange= checkTime(this.value) />');
        //     document.getElementById("selStartTimeActual").defaultValue = "20:01";
        //     document.getElementById("selEndTimeActual").defaultValue = "07:59";

        // } 
        // else if ( prdEndDate != prdStartDate && endTime >= '08:00:00' ) {
        //     Swal.fire({
        //         icon: 'warning',
        //         title: 'Time Incorrect',
        //         text: 'Please check production end time!.',
        //     })
        //     $("#shwStartTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selStartTimeActual" name="selStartTimeActual" placeholder="Enter time" min="20:01" max="07:59" onchange= checkTime(this.value) />');
        //     $("#shwEndTime").html('<input date-range-picker class="form-control date-picker" type="time" id="selEndTimeActual" name="selEndTimeActual" placeholder="Enter time" min="20:01" max="07:59" onchange= checkTime(this.value) />');
        //     document.getElementById("selStartTimeActual").defaultValue = "20:01";
        //     document.getElementById("selEndTimeActual").defaultValue = "07:59";
        // } 








    }
}
function issueActual() {
    issueActualList();
}
function issueActualList() {
    var inpPlanQty1 = $("#inpPlanQty").val();
    var inpActualQty = $("#inpActualQty").val();
    // alert(inpPlanQty1);
    // alert(inpActualQty);
    var man = $('input[name="inpWorkerIdcheck[]"]').val();
    if (man == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessfully!',
            text: 'Please fill worker ID',
        })
    } else if ($("#inpActualQty").val() == "" && $("#inpActualQty").val() == 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessfully!',
            text: 'Please fill actual production',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to issue aactual.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, issue it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../leader/issueActualProductionUser",
                    data: $("#dtActualDetail").serialize(),
                    inpPlanQty1 : inpPlanQty1,
                    cache: false,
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
                        if (data == 1) {
                            Swal.fire({
                                icon: 'success',
                                title: 'Successfully!',
                                text: 'Your data has been updated.',
                                customClass: {
                                    confirmButton: 'btn btn-success'
                                }
                            });
                            $("#selShiftCode").val("");
                            $("#inpActualQty").val("");
                            $("#inpPlanQty").val("");
                            $("#inpDiffQty").val("");
                            $("#selStartDateActual").val("");
                            $("#selStartTimeActual").val("");
                            $("#selEndDateActual").val("");
                            $("#selEndTimeActual").val("");
                            $('#tblIssueProduction').DataTable().clear().draw();
                            $('#tblIssueProduction').DataTable().ajax.reload();
                            $("#mdlAddActual").modal('hide');
                        } else {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Issue actual fail !!',
                            })
                        }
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
        });
    }

}