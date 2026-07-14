$(document).ready(function () {
    localStorage.clear();
    $.ajax({
        type: "POST",
        url: "../administrator/selLineConfig",
        data: {
            selectDepartment: $("#selDepartment").val(),
            selectLineCode: $("#selLineCode").val()
        },
        dataType: 'json',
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
            var row = "";
            // row = '<div class="row">'
            $.each(data, function (key, value) {
                row += "<div class='col-3'>"
                row += '<div class="element-card1" data-bs-toggle="modal" data-bs-target="#modalChangeConfig"  onclick = lineConfigDetail(' + value.line_id + ');>'
                row += "<div class='front-facing'>"
                row += "<h1 class='abr'>" + value.line_cd + "</h1>"
                if (value.anydesk == null || value.anydesk == 0) {
                    row += "<p class='title'>Anydesk [ No Data ]</p>"
                } else {
                    row += "<p class='title'>Anydesk [ " + value.anydesk + " ]</p>"
                }
                // row += "<span class='atomic-number'>" + value.dep_cd + "</span>"
                row += "<span class='atomic-mass'>SYSTEM  SERVICE</span>"
                row += "</div>"
                row += "<div class='back-facing' >"
                row += "<div class='row column1'>"
                row += "<div class='col-md-4'>"
                row += "<div class='form-date' style='width: 100%;text-align: left;'>"
                row += "<span class='online_animation' style='width: 30px;height: 30px;background: #1ed085;border-radius: 100%;margin-top: 0;position: relative;top: 0;left: 0;right: 0;bottom: 0;animation: online 2s infinite;'></span>"
                row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 2.5rem;font-weight: 400;color: #f3f3f3;'>Information</label>"
                row += "<hr style='margin-top: 0rem;margin-bottom: 1rem;border: 0;border-top: 2px solid #26f5c2ad;'>"
                row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 1.6rem;font-weight: 300;color: #f3f3f3;'>Department | " + value.dep_cd + "</label>"
                row += "<br>"
                row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 1.6rem;font-weight: 300;color: #f3f3f3;'>Line Code  | " + value.line_cd + "</label>"
                row += "<br>"
                if (value.anydesk == null || value.anydesk == 0) {
                    row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 1.6rem;font-weight: 300;color: #f3f3f3;'>Anydesk    | No Data</label>"
                } else {
                    row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 1.6rem;font-weight: 300;color: #f3f3f3;'>Anydesk    | " + value.anydesk + "</label>"
                }
                row += "</div>"
                row += "</div>"
                row += "<div class='col-md-1'>"
                row += "<hr style='border-top: 0px solid #c4c4c4ad;border-left: 2px solid #21ae91;height: 90%;'>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
            });
            // row += "</div>"
            $('#showLine').html(row);
        }
    });
});
$('#submit').click(function (e) {
    $.ajax({
        type: "POST",
        url: "../administrator/selLineConfig",
        data: {
            selectDepartment: $("#selDepartment").val(),
            selectLineCode: $("#selLineCode").val()
        },
        dataType: 'json',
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
            var row = "";
            // row = '<div class="row">'
            $.each(data, function (key, value) {
                row += "<div class='col-3'>"
                row += '<div class="element-card1" data-bs-toggle="modal" data-bs-target="#modalChangeConfig"  onclick = lineConfigDetail(' + value.line_id + ');>'
                row += "<div class='front-facing'>"
                row += "<h1 class='abr'>" + value.line_cd + "</h1>"
                if (value.anydesk == null || value.anydesk == 0) {
                    row += "<p class='title'>Anydesk [ No Data ]</p>"
                } else {
                    row += "<p class='title'>Anydesk [ " + value.anydesk + " ]</p>"
                }
                // row += "<span class='atomic-number'>" + value.dep_cd + "</span>"
                row += "<span class='atomic-mass'>SYSTEM  SERVICE</span>"
                row += "</div>"
                row += "<div class='back-facing' >"
                row += "<div class='row column1'>"
                row += "<div class='col-md-4'>"
                row += "<div class='form-date' style='width: 100%;text-align: left;'>"
                row += "<span class='online_animation' style='width: 30px;height: 30px;background: #1ed085;border-radius: 100%;margin-top: 0;position: relative;top: 0;left: 0;right: 0;bottom: 0;animation: online 2s infinite;'></span>"
                row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 2.5rem;font-weight: 400;color: #f3f3f3;'>Information</label>"
                row += "<hr style='margin-top: 0rem;margin-bottom: 1rem;border: 0;border-top: 2px solid #26f5c2ad;'>"
                row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 1.6rem;font-weight: 300;color: #f3f3f3;'>Department | " + value.dep_cd + "</label>"
                row += "<br>"
                row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 1.6rem;font-weight: 300;color: #f3f3f3;'>Line Code  | " + value.line_cd + "</label>"
                row += "<br>"
                if (value.anydesk == null || value.anydesk == 0) {
                    row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 1.6rem;font-weight: 300;color: #f3f3f3;'>Anydesk    | No Data</label>"
                } else {
                    row += "<label class='form-date__label' for='input-date' style='margin-left: 8px;font-size: 1.6rem;font-weight: 300;color: #f3f3f3;'>Anydesk    | " + value.anydesk + "</label>"
                }
                row += "</div>"
                row += "</div>"
                row += "<div class='col-md-1'>"
                row += "<hr style='border-top: 0px solid #c4c4c4ad;border-left: 2px solid #21ae91;height: 90%;'>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
                row += "</div>"
            });
            // row += "</div>"
            $('#showLine').html(row);
        }
    });
});
$(document).ready(function () {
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
                console.log(data);
                $('select[name="selLineCode"]').empty();
                $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
});
function lineConfigDetail(line) {
    var id = line;
    $.ajax({
        type: "POST",
        url: "../administrator/counterMaster",
        dataType: 'json',
        success: function (datamaster) {
            $.ajax({
                type: "POST",
                url: "../administrator/counterNo",
                data: {
                    data: id
                },
                dataType: 'json',
                success: function (datacounter) {

                    $.ajax({
                        type: "POST",
                        url: "../administrator/lineMaster",
                        data: {
                            data: id
                        },
                        dataType: 'json',
                        success: function (dataline) {
                            $.each(dataline, function (key, value) {
                                $("#shwLineCD").html('<span value=' + value.line_cd + '>' + value.line_cd + '</span>');
                                $("#inpLineMaster").val(value.line_cd);

                            });
                        }
                    });
                    var row = '';
                    if (datacounter != '') {
                        $.each(datacounter, function (key, value) {

                            if (value.me_line_cd != 'undefined') {
                                row += '<option value="' + value.mect_id + '">' + value.Countt + '</option>';
                                var linecd = value.me_line_cd.lenght;
                                var number = 1;
                                $.each(datamaster, function (key, valueMaster) {
                                    if (value.mect_id != valueMaster.mect_id) {
                                        row += '<option value="' + valueMaster.mect_id + '">' + valueMaster.mect_name + '</option>';
                                    }
                                })
                                $("#selCounterNo").html(row);

                            } else {
                                $.each(datamaster, function (key, valueMaster) {
                                    row += '<option value="' + valueMaster.mect_id + '">' + valueMaster.mect_name + '</option>';
                                })
                                $("#selCounterNo").html(row);
                            }
                        });
                    } else {
                        $.each(datamaster, function (key, valueMaster) {
                            row += '<option value="' + valueMaster.mect_id + '">' + valueMaster.mect_name + '</option>';
                        })
                        $("#selCounterNo").html(row);
                    }
                }
            });
        }
    });
    $.ajax({
        type: "POST",
        url: "../administrator/portPrinter",
        dataType: 'json',
        success: function (datamaster) {
            $.ajax({
                type: "POST",
                url: "../administrator/counterNo",
                data: {
                    data: id
                },
                dataType: 'json',
                success: function (datacounter) {
                    var row = '';
                    if (datacounter != '') {
                        $.each(datacounter, function (key, value) {
                            if (datacounter !== null) {
                                row += '<option value="' + value.mep_id + '">' + value.Printer + '</option>';
                                var number = 1;
                                $.each(datamaster, function (key, valueMaster) {
                                    if (value.mep_id != valueMaster.mep_id) {
                                        row += '<option value="' + valueMaster.mep_id + '">' + valueMaster.mep_name + '</option>';
                                    }
                                })
                                $("#selPrinter").html(row);
                            } else if (datacounter === null) {
                                $.each(datamaster, function (key, valueMaster) {
                                    row += '<option value="' + valueMaster.mep_id + '">' + valueMaster.mep_name + '</option>';
                                })
                                $("#selPrinter").html(row);
                            }
                        });
                    } else {
                        $.each(datamaster, function (key, valueMaster) {
                            row += '<option value="' + valueMaster.mep_id + '">' + valueMaster.mep_name + '</option>';
                        })
                        $("#selPrinter").html(row);
                    }
                }
            });
        }
    });
    $.ajax({
        type: "POST",
        url: "../administrator/getPortdio",
        dataType: 'json',
        success: function (datamaster) {
            $.ajax({
                type: "POST",
                url: "../administrator/counterNo",
                data: {
                    data: id
                },
                dataType: 'json',
                success: function (datacounter) {
                    var row = '';
                    if (datacounter != '') {
                        $.each(datacounter, function (key, value) {
                            if (datacounter !== null) {
                                row += '<option value="' + value.mec_id + '">' + value.DIO + '</option>';
                                var number = 1;
                                $.each(datamaster, function (key, valueMaster) {
                                    if (value.mec_id != valueMaster.mec_id) {
                                        row += '<option value="' + valueMaster.mec_id + '">' + valueMaster.mec_name + '</option>';
                                    }
                                })
                                $("#selDioPort").html(row);
                            } else if (datacounter === null) {
                                $.each(datamaster, function (key, valueMaster) {
                                    row += '<option value="' + valueMaster.mec_id + '">' + valueMaster.mec_name + '</option>';
                                })
                                $("#selDioPort").html(row);
                            }
                        });
                    } else {
                        $.each(datamaster, function (key, valueMaster) {
                            row += '<option value="' + valueMaster.mec_id + '">' + valueMaster.mec_name + '</option>';
                        })
                        $("#selDioPort").html(row);
                    }
                }
            });
        }
    });
    $.ajax({
        type: "POST",
        url: "../administrator/getPortscanner",
        dataType: 'json',
        success: function (datamaster) {
            $.ajax({
                type: "POST",
                url: "../administrator/counterNo",
                data: {
                    data: id
                },
                dataType: 'json',
                success: function (datacounter) {
                    var row = '';
                    if (datacounter != '') {
                        $.each(datacounter, function (key, value) {
                            if (datacounter !== null) {
                                row += '<option value="' + value.mes_id + '">' + value.Scanner + '</option>';
                                var number = 1;
                                $.each(datamaster, function (key, valueMaster) {
                                    if (value.mes_id != valueMaster.mes_id) {
                                        row += '<option value="' + valueMaster.mes_id + '">' + valueMaster.mes_name + '</option>';
                                    }
                                })
                                $("#selScanner").html(row);
                            } else if (datacounter === null) {
                                $.each(datamaster, function (key, valueMaster) {
                                    row += '<option value="' + valueMaster.mes_id + '">' + valueMaster.mes_name + '</option>';
                                })
                                $("#selScanner").html(row);
                            }
                        });
                    } else {
                        $.each(datamaster, function (key, valueMaster) {
                            row += '<option value="' + valueMaster.mes_id + '">' + valueMaster.mes_name + '</option>';
                        })
                        $("#selScanner").html(row);
                    }
                }
            });
        }
    });
    $.ajax({
        type: "POST",
        url: "../administrator/deviceName",
        dataType: 'json',
        success: function (datamaster) {
            $.ajax({
                type: "POST",
                url: "../administrator/counterNo",
                data: {
                    data: id
                },
                dataType: 'json',
                success: function (datacounter) {
                    var row = '';
                    if (datacounter != '') {
                        $.each(datacounter, function (key, value) {
                            if (datacounter !== null) {
                                row += '<option value="' + value.me_cnt_typ + '">' + value.Device + '</option>';
                                var number = 1;
                                $.each(datamaster, function (key, valueMaster) {
                                    if (value.me_cnt_typ != valueMaster.mecg_id) {
                                        var row = '';
                                        row += '<option value="' + valueMaster.mecg_id + '">' + valueMaster.mecg_name + '</option>';
                                    }
                                })
                                $("#selDeviceName").html(row);
                            } else if (datacounter === null) {
                                $.each(datamaster, function (key, valueMaster) {
                                    row += '<option value="' + valueMaster.mecg_id + '">' + valueMaster.mecg_name + '</option>';
                                })
                                $("#selDeviceName").html(row);
                            }
                        });
                    } else {
                        $.each(datamaster, function (key, valueMaster) {
                            row += '<option value="' + valueMaster.mecg_id + '">' + valueMaster.mecg_name + '</option>';
                        })
                        $("#selDeviceName").html(row);
                    }
                }
            });
        }
    });
    $.ajax({
        type: "POST",
        url: "../administrator/deviceName",
        dataType: 'json',
        success: function (datamaster) {
            $.ajax({
                type: "POST",
                url: "../administrator/counterNo",
                data: {
                    data: id
                },
                dataType: 'json',
                success: function (datacounter) {
                    var row = '';
                    if (datacounter != '') {
                        $.each(datacounter, function (key, value) {
                            if (datacounter !== null) {
                                row += '<option value="' + value.me_cnt_typ + '">' + value.Device + '</option>';
                                var number = 1;
                                $.each(datamaster, function (key, valueMaster) {
                                    if (value.me_cnt_typ != valueMaster.mecg_id) {
                                        row += '<option value="' + valueMaster.mecg_id + '">' + valueMaster.mecg_name + '</option>';
                                    }
                                })
                                $("#selDeviceName").html(row);
                            } else if (datacounter === null) {
                                $.each(datamaster, function (key, valueMaster) {
                                    row += '<option value="' + valueMaster.mecg_id + '">' + valueMaster.mecg_name + '</option>';
                                })
                                $("#selDeviceName").html(row);
                            }
                        });
                    } else {
                        $.each(datamaster, function (key, valueMaster) {
                            row += '<option value="' + valueMaster.mecg_id + '">' + valueMaster.mecg_name + '</option>';
                        })
                        $("#selDeviceName").html(row);
                    }
                }
            });
        }
    });
}
function ChangeConfigLine() {
    // alert("wow");
    var inpLineMaster = $("#inpLineMaster").val();
    var selCounterNo = $("#selCounterNo").val();
    var selCountingNo = $("#selCountingNo").val();
    var selCavity = $("#selCavity").val();
    var selPrinter = $("#selPrinter").val();
    var selDioPort = $("#selDioPort").val();
    var selScanner = $("#selScanner").val();
    var selDelay = $("#selDelay").val();
    var selDeviceName = $("#selDeviceName").val();
    Swal.fire({
        title: 'Are you sure?',
            text: "Do you want to change line config.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, updated it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
    }).then((result) => {
        if (result.value) {
            $.ajax({
                type: "POST",
                url: "../administrator/ChangeLineConfig",
                data: {
                    inpLineMaster: inpLineMaster,
                    selCounterNo: selCounterNo,
                    selCountingNo: selCountingNo,
                    selCavity: selCavity,
                    selPrinter: selPrinter,
                    selDioPort: selDioPort,
                    selScanner: selScanner,
                    selDelay: selDelay,
                    selDeviceName: selDeviceName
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
                success: function(data) {
                    if (data == 1) {
                        Swal.fire({
                            icon: 'success',
                            title: 'Successfully!',
                            text: 'Your data has been updated.',
                            customClass: {
                                confirmButton: 'btn btn-success'
                            }
                        });
                        // $("#Modal_edit").modal('hide');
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
    })
}

