$(document).ready(function () {
    localStorage.clear();
    $.ajax({
        type: "POST",
        url: "../plan/selPlan",
        dataSrc: "data",
        dataType: 'json',
        data: {
            selectLineCode: $("#selLineCode").val()
        },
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
            var Remain = '';
            var Today = '';
            var Tomorrow = '';
            var Future = '';
            $.each(data, function (key, value) {
                $("#lineDetail").html("<input type='text' name='inpLineDetail' id='inpLineDetail' value='" + value.LINE_CD + "' hidden>")
                if (value.PROD_FLG == 1) {
                    remain = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                        remain += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                    remain += "WI : " + value.WI_NO + " <br>";
                    remain += "Part No. : " + value.ITEM_CD + " <br>";
                    remain += "Model : " + value.MODEL + " <br>";
                    remain += "Plan : " + value.PLAN_QTY + " <br>";
                    remain += "Prod : " + value.ACT_QTY + " <br>";
                    remain += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                    remain += "Remain : " + value.REM_QTY + " <br>";
                    remain += "Original Plan : " + value.ORG_PLAN + " ";
                    remain += "</p>";
                    Remain += remain;
                } else if (value.PROD_FLG == 2) {
                    if (value.PRD_COMP_FLG == 1) {
                        var wi = value.WI_NO;
                        var item = value.ITEM_CD;
                        today = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                            today += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                        today += "<span class='online_animation' style='float: right;width: 35px;height: 35px;box-shadow: 0px 0px 10px 0px #22d187;background: #1ed085;border-radius: 100%;position: relative;top: 0px;left: 0px;-webkit-animation: online 2s infinite;animation: online 2s infinite;'></span>";
                        today += "WI : " + value.WI_NO + " <br>";
                        today += "Part No. : " + value.ITEM_CD + " <br>";
                        today += "Model : " + value.MODEL + " <br>";
                        today += "Plan : " + value.PLAN_QTY + " <br>";
                        today += "Prod : " + value.ACT_QTY + " <br>";
                        today += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                        today += "Remain : " + value.REM_QTY + " <br>";
                        today += "Original Plan : " + value.ORG_PLAN + " ";
                        today += "</p>";
                        Today += today;
                    } else if (value.PRD_COMP_FLG == 0) {
                        today = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                            today += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                        today += "<span class='online_animation' style='float: right;width: 35px;height: 35px;background: #ff3131;box-shadow: 0px 0px 10px 0px red;border-radius: 100%;position: relative;top: 0px;left: 0px;-webkit-animation: online 2s infinite;animation: online 2s infinite;'></span>";
                        today += "WI : " + value.WI_NO + " <br>";
                        today += "Part No. : " + value.ITEM_CD + " <br>";
                        today += "Model : " + value.MODEL + " <br>";
                        today += "Plan : " + value.PLAN_QTY + " <br>";
                        today += "Prod : " + value.ACT_QTY + " <br>";
                        today += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                        today += "Remain : " + value.REM_QTY + " <br>";
                        today += "Original Plan : " + value.ORG_PLAN + " ";
                        today += "</p>";
                        Today += today;
                    }
                } else if (value.PROD_FLG === '3') {
                    tomorrow = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                        tomorrow += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                    tomorrow += "WI : " + value.WI_NO + " <br>";
                    tomorrow += "Part No. : " + value.ITEM_CD + " <br>";
                    tomorrow += "Model : " + value.MODEL + " <br>";
                    tomorrow += "Plan : " + value.PLAN_QTY + " <br>";
                    tomorrow += "Prod : " + value.ACT_QTY + " <br>";
                    tomorrow += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                    tomorrow += "Remain : " + value.REM_QTY + " <br>";
                    tomorrow += "Original Plan : " + value.ORG_PLAN + " ";
                    tomorrow += "</p>";
                    Tomorrow += tomorrow;
                } else if (value.PROD_FLG === '4') {
                    future = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                        future += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                    future += "WI : " + value.WI_NO + " <br>";
                    future += "Part No. : " + value.ITEM_CD + " <br>";
                    future += "Model : " + value.MODEL + " <br>";
                    future += "Plan : " + value.PLAN_QTY + " <br>";
                    future += "Prod : " + value.ACT_QTY + " <br>";
                    future += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                    future += "Remain : " + value.REM_QTY + " <br>";
                    future += "Original Plan : " + value.ORG_PLAN + " ";
                    future += "</p>";
                    Future += future;
                }
            });
            $("#trash").html(Remain);
            $("#to-do").html(Today);
            $("#doing").html(Tomorrow);
            $("#done").html(Future);

        }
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
                // console.log(data);
                $('select[name="selLineCode"]').empty();
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
});
function getDataBOM(wi) {
    var wi = wi;
    $('#tblBOM').DataTable({
        destroy: true,
        ajax: {
            type: 'POST',
            url: "../plan/selBomDetail",
            data: {
                data: wi
            },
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
        columns: [{
            "data": 'ITEM_CD'
        },
        {
            "data": 'ITEM_NAME'
        },
        {
            "data": 'LOCATION'
        },
        {
            "data": 'UNIT'
        },
        {
            "data": 'UNIT_TOTAL'
        },
        ],
    });
}
$('#submit').click(function (e) {
    $.ajax({
        type: "POST",
        url: "../plan/selPlan",
        dataSrc: "data",
        dataType: 'json',
        data: {
            selectLineCode: $("#selLineCode").val()
        },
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
            var Remain = '';
            var Today = '';
            var Tomorrow = '';
            var Future = '';
            $.each(data, function (key, value) {
                $("#lineDetail").html("<input type='text' name='inpLineDetail' id='inpLineDetail' value='" + value.LINE_CD + " hidden>")
                if (value.PROD_FLG === '1') {
                    remain = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                        remain += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                    remain += "WI : " + value.WI_NO + " <br>";
                    remain += "Part No. : " + value.ITEM_CD + " <br>";
                    remain += "Model : " + value.MODEL + " <br>";
                    remain += "Plan : " + value.PLAN_QTY + " <br>";
                    remain += "Prod : " + value.ACT_QTY + " <br>";
                    remain += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                    remain += "Remain : " + value.REM_QTY + " <br>";
                    remain += "Original Plan : " + value.ORG_PLAN + " ";
                    remain += "</p>";
                    Remain += remain;
                } else if (value.PROD_FLG === '2') {
                    if (value.PRD_COMP_FLG == 1) {
                        var wi = value.WI_NO;
                        var item = value.ITEM_CD;
                        today = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                            today += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                        today += "<span class='online_animation' style='float: right;width: 35px;height: 35px;box-shadow: 0px 0px 10px 0px #22d187;background: #1ed085;border-radius: 100%;position: relative;top: 0px;left: 0px;-webkit-animation: online 2s infinite;animation: online 2s infinite;'></span>";
                        today += "<span> WI : " + value.WI_NO + " </span><br>";
                        today += "<span> Part No. : " + value.ITEM_CD + " </span><br>";
                        today += "<span> Model : " + value.MODEL + " </span><br>";
                        today += "<span> Plan : " + value.PLAN_QTY + " </span><br>";
                        today += "<span> Prod : " + value.ACT_QTY + " </span><br>";
                        today += "<span> <button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                        today += "<span> Remain : " + value.REM_QTY + " </span><br>";
                        today += "<span> Original Plan : " + value.ORG_PLAN + " </span>";
                        today += "</p>";
                        Today += today;
                    } else if (value.PRD_COMP_FLG == 0) {
                        today = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                            today += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                        today += "<span class='online_animation' style='float: right;width: 35px;height: 35px;background: #ff3131;box-shadow: 0px 0px 10px 0px red;border-radius: 100%;position: relative;top: 0px;left: 0px;-webkit-animation: online 2s infinite;animation: online 2s infinite;'></span>";
                        today += "WI : " + value.WI_NO + " <br>";
                        today += "Part No. : " + value.ITEM_CD + " <br>";
                        today += "Model : " + value.MODEL + " <br>";
                        today += "Plan : " + value.PLAN_QTY + " <br>";
                        today += "Prod : " + value.ACT_QTY + " <br>";
                        today += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                        today += "Remain : " + value.REM_QTY + " <br>";
                        today += "Original Plan : " + value.ORG_PLAN + " ";
                        today += "</p>";
                        Today += today;
                    }
                } else if (value.PROD_FLG === '3') {
                    tomorrow = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                        tomorrow += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                    tomorrow += "WI : " + value.WI_NO + " <br>";
                    tomorrow += "Part No. : " + value.ITEM_CD + " <br>";
                    tomorrow += "Model : " + value.MODEL + " <br>";
                    tomorrow += "Plan : " + value.PLAN_QTY + " <br>";
                    tomorrow += "Prod : " + value.ACT_QTY + " <br>";
                    tomorrow += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                    tomorrow += "Remain : " + value.REM_QTY + " <br>";
                    tomorrow += "Original Plan : " + value.ORG_PLAN + " ";
                    tomorrow += "</p>";
                    Tomorrow += tomorrow;
                } else if (value.PROD_FLG === '4') {
                    future = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                        future += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                    future += "WI : " + value.WI_NO + " <br>";
                    future += "Part No. : " + value.ITEM_CD + " <br>";
                    future += "Model : " + value.MODEL + " <br>";
                    future += "Plan : " + value.PLAN_QTY + " <br>";
                    future += "Prod : " + value.ACT_QTY + " <br>";
                    future += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                    future += "Remain : " + value.REM_QTY + " <br>";
                    future += "Original Plan : " + value.ORG_PLAN + " ";
                    future += "</p>";
                    Future += future;
                }
            });
            $("#trash").html(Remain);
            $("#to-do").html(Today);
            $("#doing").html(Tomorrow);
            $("#done").html(Future);

        }
    });
});
/* Custom Dragula JS */
dragula([
    document.getElementById("to-do"),
    document.getElementById("doing"),
    document.getElementById("done"),
    document.getElementById("trash")
]);
removeOnSpill:
/* Vanilla JS to add a new task */
function addTask() {
    /* Get task text from input */
    var inputTask = document.getElementById("taskText").value;
    /* Add task to the 'To Do' column */
    document.getElementById("to-do").innerHTML +=
        "<li class='task'><p>" + inputTask + "</p></li>";
    /* Clear task text from input after adding task */
    document.getElementById("taskText").value = "";
}
/* Vanilla JS to delete tasks in 'Trash' column */
function emptyTrash() {
    /* Clear tasks from 'Trash' column */
    document.getElementById("trash").innerHTML = "";
}
// $(".wrapper").attr('style', 'display:none');
function editPlan() {
    // alert($("#inpLineDetail").val());
    var today_panel = [];
    var today_plan_date = [];
    var tomorrow_panel = [];
    var tomorrow_plan_date = [];
    var next2day_panel = [];
    var next2day_plan_date = [];
    var remain_panel = [];
    var remain_plan_date = [];
    var list_today = document.getElementById("to-do");
    var liTags_today = list_today.getElementsByTagName("li");
    for (var i = 0; i < liTags_today.length; i++) {
        today_panel.push(liTags_today[i].id);
        today_plan_date.push(liTags_today[i].value);
    }
    var jsonString_today = JSON.stringify(today_panel);
    var date_today_upd = JSON.stringify(today_plan_date);
    console.log('today' + ' >> ' + jsonString_today);
    console.log('today' + ' >> ' + date_today_upd);
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to update plan.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, update it!',
        customClass: {
            confirmButton: 'btn btn-primary me-1',
            cancelButton: 'btn btn-label-secondary'
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.value) {
            $.ajax({
                type: "POST",
                url: "../plan/changePlanToday",
                data: {
                    data: jsonString_today,
                    date_data: date_today_upd,
                    line: $("#inpLineDetail").val()
                },
                cache: false,
                success: function (data) {
                    console.log(data);
                    // alert(data);
                    if (data.trim() != ' ') {
                        Swal.fire(
                            'Successfully!',
                            'Your data has been updated.',
                            'success'
                        )
                    } else {
                        Swal.fire({
                            icon: 'warning',
                            title: 'Unsuccessfully!',
                            text: 'Your data plan in the works.',
                        })
                    }
                }
            });
            var list_tomorrow = document.getElementById("doing");
            var liTags_tomorrow = list_tomorrow.getElementsByTagName("li");
            for (var i = 0; i < liTags_tomorrow.length; i++) {
                tomorrow_panel.push(liTags_tomorrow[i].id);
                tomorrow_plan_date.push(liTags_tomorrow[i].value);
            }
            var jsonString_tomorrow = JSON.stringify(tomorrow_panel);
            var date_tomorrow_upd = JSON.stringify(tomorrow_plan_date);
            $.ajax({
                type: "POST",
                url: "../plan/changePlanTomorow",
                data: {
                    data: jsonString_tomorrow,
                    date_data: date_tomorrow_upd
                },
                cache: false,
                success: function (data) {
                    // console.log('tomorrow' + ' >> ' + data);
                }
            });
            var list_next2day = document.getElementById("done");
            var liTags_next2day = list_next2day.getElementsByTagName("li");
            for (var i = 0; i < liTags_next2day.length; i++) {
                next2day_panel.push(liTags_next2day[i].id);
                next2day_plan_date.push(liTags_next2day[i].value);
            }
            var jsonString_next2day = JSON.stringify(next2day_panel);
            var date_next2day_upd = JSON.stringify(next2day_plan_date);
            $.ajax({
                type: "POST",
                url: "../plan/changePlanTwoNextDay",
                data: {
                    data: jsonString_next2day,
                    date_data: date_next2day_upd
                },
                cache: false,
                success: function (data) {
                    // console.log('Next Day' + ' >> ' + data);
                }
            });
            var list_remainplan = document.getElementById("trash");
            var liTags_remainplan = list_remainplan.getElementsByTagName("li");
            for (var i = 0; i < liTags_remainplan.length; i++) {
                remain_panel.push(liTags_remainplan[i].id);
                remain_plan_date.push(liTags_remainplan[i].value);
            }
            var jsonString_reamin = JSON.stringify(remain_panel);
            var date_reamin_upd = JSON.stringify(remain_plan_date);
            $.ajax({
                type: "POST",
                url: "../plan/changePlanRemain",
                data: {
                    data: jsonString_reamin,
                    date_data: date_reamin_upd
                },
                cache: false,
                success: function (data) {
                    // console.log('Remain Day' + ' >> ' + data);
                }
            });
            $("#trash").html("");
            $("#to-do").html("");
            $("#doing").html("");
            $("#done").html("");
            var dept = $("#dept_selected").val();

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
        setTimeout(() => {
            rePlan();
            // alert("wow");
        }, 1000);
        // setInterval(rePlan(), 600);
        function rePlan() {
            var line = $("#selLineCode").val();
            $.ajax({
                type: "POST",
                url: "../plan/selPlan",
                dataSrc: "data",
                dataType: 'json',
                data: {
                    selectLineCode: $("#selLineCode").val()
                },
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
                    var Remain = '';
                    var Today = '';
                    var Tomorrow = '';
                    var Future = '';
                    $.each(data, function (key, value) {
                        $("#lineDetail").html("<input type='text' name='inpLineDetail' id='inpLineDetail' value='" + value.LINE_CD + "' hidden>")
                        if (value.PROD_FLG === '1') {
                            remain = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                                remain += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                            remain += "WI : " + value.WI_NO + " <br>";
                            remain += "Part No. : " + value.ITEM_CD + " <br>";
                            remain += "Model : " + value.MODEL + " <br>";
                            remain += "Plan : " + value.PLAN_QTY + " <br>";
                            remain += "Prod : " + value.ACT_QTY + " <br>";
                            remain += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                            remain += "Remain : " + value.REM_QTY + " <br>";
                            remain += "Original Plan : " + value.ORG_PLAN + " ";
                            remain += "</p>";
                            Remain += remain;
                        } else if (value.PROD_FLG === '2') {
                            if (value.PRD_COMP_FLG == 1) {
                                var wi = value.WI_NO;
                                var item = value.ITEM_CD;
                                today = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                                    today += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                                today += "<span class='online_animation' style='float: right;width: 35px;height: 35px;box-shadow: 0px 0px 10px 0px #22d187;background: #1ed085;border-radius: 100%;position: relative;top: 0px;left: 0px;-webkit-animation: online 2s infinite;animation: online 2s infinite;'></span>";
                                today += "WI : " + value.WI_NO + " <br>";
                                today += "Part No. : " + value.ITEM_CD + " <br>";
                                today += "Model : " + value.MODEL + " <br>";
                                today += "Plan : " + value.PLAN_QTY + " <br>";
                                today += "Prod : " + value.ACT_QTY + " <br>";
                                today += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                                today += "Remain : " + value.REM_QTY + " <br>";
                                today += "Original Plan : " + value.ORG_PLAN + " ";
                                today += "</p>";
                                Today += today;
                            } else if (value.PRD_COMP_FLG == 0) {
                                today = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                                    today += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                                today += "<span class='online_animation' style='float: right;width: 35px;height: 35px;background: #ff3131;box-shadow: 0px 0px 10px 0px red;border-radius: 100%;position: relative;top: 0px;left: 0px;-webkit-animation: online 2s infinite;animation: online 2s infinite;'></span>";
                                today += "WI : " + value.WI_NO + " <br>";
                                today += "Part No. : " + value.ITEM_CD + " <br>";
                                today += "Model : " + value.MODEL + " <br>";
                                today += "Plan : " + value.PLAN_QTY + " <br>";
                                today += "Prod : " + value.ACT_QTY + " <br>";
                                today += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                                today += "Remain : " + value.REM_QTY + " <br>";
                                today += "Original Plan : " + value.ORG_PLAN + " ";
                                today += "</p>";
                                Today += today;
                            }
                        } else if (value.PROD_FLG === '3') {
                            tomorrow = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                                tomorrow += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                            tomorrow += "WI : " + value.WI_NO + " <br>";
                            tomorrow += "Part No. : " + value.ITEM_CD + " <br>";
                            tomorrow += "Model : " + value.MODEL + " <br>";
                            tomorrow += "Plan : " + value.PLAN_QTY + " <br>";
                            tomorrow += "Prod : " + value.ACT_QTY + " <br>";
                            tomorrow += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                            tomorrow += "Remain : " + value.REM_QTY + " <br>";
                            tomorrow += "Original Plan : " + value.ORG_PLAN + " ";
                            tomorrow += "</p>";
                            Tomorrow += tomorrow;
                        } else if (value.PROD_FLG === '4') {
                            future = "<li class='task' id=" + value.WI_NO + " value=" + value.WI_NO + ">",
                                future += "<p style = 'width: 100%;padding: 8px;' id='sub_today' value=" + value.WI_NO + ">";
                            future += "WI : " + value.WI_NO + " <br>";
                            future += "Part No. : " + value.ITEM_CD + " <br>";
                            future += "Model : " + value.MODEL + " <br>";
                            future += "Plan : " + value.PLAN_QTY + " <br>";
                            future += "Prod : " + value.ACT_QTY + " <br>";
                            future += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#mdlViewBOM'  onclick = getDataBOM('" + value.WI_NO + "');  id='button-2' style='cursor: pointer;width: 40px;height: 40px;float: right;margin: 2px;background: #1f3b58;border-radius: 84%;border: 0px solid #869dac;color: #ffffff;'><i class='menu-icon tf-icons bx bx-search fs-4 lh-0' style='margin-right:0px;'></i></button>";
                            future += "Remain : " + value.REM_QTY + " <br>";
                            future += "Original Plan : " + value.ORG_PLAN + " ";
                            future += "</p>";
                            Future += future;
                        }
                    });
                    $("#trash").html(Remain);
                    $("#to-do").html(Today);
                    $("#doing").html(Tomorrow);
                    $("#done").html(Future);
                }
            });
        }
        // alert("wow");
    });
}
// $(document).ready(function () {
    // alert($("#selLineCode").val());
// });
// function printPlanToDay(){
//     var lineCD  = $("#selLineCode").val();
//     var depCD  = $("#selDepartment").val();
//     window.open('../plan/formPlanToday?lineCD=' + lineCD + '&depCD='+ depCD +'' , "_blank");
// 	// window.location.href = "../plan/formPlanToday?lineCD=" + lineCD;
// }
function PDF() {
    var lineCD  = $("#selLineCode").val();
    var depCD  = $("#selDepartment").val();
        // var row = '';
        // row += '<a href="../plan/formPlanToday?lineCD=' + lineCD + '&depCD='+ depCD +'.pdf">example</a>'
//     // row = '<a href="../plan/formPlanToday?lineCD=' + lineCD + '&depCD='+ depCD +'.pdf">example</a>';
        // row += ' alt : <a href="../plan/formPlanToday?lineCD=' + lineCD + '&depCD='+ depCD +'">test.pdf</a>';
//     // row += '</object>';
    // $("#genPDF").html(row);
    window.open('../plan/formPlanToday?lineCD=' + lineCD + '&depCD='+ depCD +'' , "_blank");
// 	// window.location.href = "../plan/formPlanToday?lineCD=" + lineCD;
}
       
    



