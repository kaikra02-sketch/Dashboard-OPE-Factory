// $(".wrapper").attr('style', 'display:none');
function wow() {
    var element = document.documentElement; // Fullscreen the entire document

    if (element.requestFullscreen) {
        element.requestFullscreen();
    } else if (element.mozRequestFullScreen) { /* Firefox */
        element.mozRequestFullScreen();
    } else if (element.webkitRequestFullscreen) { /* Chrome, Safari & Opera */
        element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) { /* IE/Edge */
        element.msRequestFullscreen();
    }
}
document.addEventListener('DOMContentLoaded', function () {
    var modeSwitch = document.querySelector('.mode-switch');

    modeSwitch.addEventListener('click', function () {
        document.documentElement.classList.toggle('dark');
        modeSwitch.classList.toggle('active');
    });

    var listView = document.querySelector('.list-view');
    var gridView = document.querySelector('.grid-view');
    var projectsList = document.querySelector('.project-boxes');

    listView.addEventListener('click', function () {
        gridView.classList.remove('active');
        listView.classList.add('active');
        projectsList.classList.remove('jsGridView');
        projectsList.classList.add('jsListView');
    });

    gridView.addEventListener('click', function () {
        gridView.classList.add('active');
        listView.classList.remove('active');
        projectsList.classList.remove('jsListView');
        projectsList.classList.add('jsGridView');
    });

    // document.querySelector('.messages-btn').addEventListener('click', function () {
    //     document.querySelector('.messages-section').classList.add('show');
    // });

    // document.querySelector('.messages-close').addEventListener('click', function () {
    //     document.querySelector('.messages-section').classList.remove('show');
    // });
});
// selDepartment
$(document).ready(function () {
    showData()
    // setInterval(() => {
    //     showData()
    // } , 300000 );
    // window.setInterval(function() {
    //     var elem = document.getElementById('data');
    //     elem.scrollTop = elem.scrollHeight;
    //   }, 5000);
})
async function showData () {
    $.ajax({
        type: "POST",
        url: "../dashboard/selDataProduction",
        data: {
            data: $("#selDepartment").val()
        },
        "dataType": 'Json',
        success: function (data) {
            var row = '';
            $.each(data, function (key, value) {
                let actQty = (value.ACT_QTY * 100) / value.QTY;
                let result = parseFloat(actQty).toFixed(2);
                $.ajax({
                    type: "POST",
                    url: "../dashboard/selPictureEmp",
                    data: {
                        data: value.WI
                    },
                    "dataType": 'Json',
                    success: function (data) {
                        row += '<div class="project-box-wrapper">'
                        row += '<div class="project-box" style="    background-image: url(../asset/img/pattern_h.png);background-color: #14273b;">'
                        row += '<div class="project-box-header">'
                        row += '<span>'
                        $.each(data, function (key, valueMan) {
                            let imageURL;
                            let imageURLMain = 'http://192.168.161.207/tbkk_shopfloor_sys/asset/img_emp/' + valueMan.staff_cd + '.jpg';
                            if (imageURLMain) {
                                imageURL = imageURLMain;
                            } else {
                                imageURL = '<img style="width:33px;height:33px !important;border-radius:50%;" src="' + imageURL + '" class="img-fluid">'
                            }
                            row += '<img style="width:33px;height:33px !important;border-radius:50%;" src="' + imageURL + '" class="img-fluid">'
                        })
                        row += '</span>'
                        row += '<div class="more-wrapper">'
                        row += '<button class="project-btn-more">'
                        row += '<svg xmlns="http://www.w3.org/2000/svg" width="24"'
                        row += 'height="24" viewBox="0 0 24 24" fill="none"'
                        row += 'stroke="currentColor" stroke-width="2"'
                        row += 'stroke-linecap="round" stroke-linejoin="round"'
                        row += 'class="feather feather-more-vertical">'
                        row += '<circle cx="12" cy="12" r="1" />'
                        row += '<circle cx="12" cy="5" r="1" />'
                        row += '<circle cx="12" cy="19" r="1" />'
                        row += '</svg>'
                        row += '</button>'
                        row += '</div>'
                        row += '</div>'
                        row += '<div class="project-box-content-header">'
                        row += '<p class="box-content-header" style="color: white;font-size:18px;">' + value.LINE_CD + '</p>'
                        row += '<p class="box-content-subheader">PLAN | ' + value.QTY + '      ACT | ' + value.ACT_QTY + '</p>'
                        row += '</div>'
                        row += '<div class="box-progress-wrapper">'
                        row += '<p class="box-progress-header">Progress</p>'
                        row += '<div class="box-progress-bar">'
                        row += '<span class="box-progress"'
                        row += 'style="width: ' + result + '%; background-color: #14e32d"></span>'
                        row += '</div>'
                        row += '<p class="box-progress-percentage">' + result + '%</p>'
                        row += '</div>'
                        row += '</div>'
                        row += '</div>'
                        $("#contentProduction").html(row);
                    }
                })
            });
        }
    });
    $.ajax({
        type: "POST",
        url: "../dashboard/selDataProductionDetail",
        data: {
            data: $("#selDepartment").val()
        },
        "dataType": 'Json',
        success: function (data) {
            $.each(data, function (key, value) {
                $("#planQty").val(value.PLAN_QTY.toLocaleString());
                $("#actQty").val(value.ACT_QTY.toLocaleString());
                $("#diffQty").val(value.DIFF_QTY.toLocaleString());
            })   
        }  
    });
    await delay(4000);
    $(".wrapper").attr('style', 'display:none');
}
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function selDataProduction() {
    $(".wrapper").attr('style', 'display:flex');
    $.ajax({
        type: "POST",
        url: "../dashboard/selDataProduction",
        data: {
            data: $("#selDepartment").val()
        },
        "dataType": 'Json',
        success: function (data) {
            var row = '';
            $.each(data, function (key, value) {
                let actQty = (value.ACT_QTY * 100) / value.QTY;
                let result = parseFloat(actQty).toFixed(2);
                $.ajax({
                    type: "POST",
                    url: "../dashboard/selPictureEmp",
                    data: {
                        data: value.WI
                    },
                    "dataType": 'Json',
                    success: function (data) {
                        row += '<div class="project-box-wrapper">'
                        row += '<div class="project-box" style="    background-image: url(../asset/img/pattern_h.png);background-color: #14273b;">'
                        row += '<div class="project-box-header">'
                        row += '<span>'
                        $.each(data, function (key, valueMan) {
                            let imageURL;
                            let imageURLMain = 'http://192.168.161.207/tbkk_shopfloor_sys/asset/img_emp/' + valueMan.staff_cd + '.jpg';
                            if (imageURLMain) {
                                imageURL = imageURLMain;
                            } else {
                                imageURL = '<img style="width:33px;height:33px !important;border-radius:50%;" src="' + imageURL + '" class="img-fluid">'
                            }
                            row += '<img style="width:33px;height:33px !important;border-radius:50%;" src="' + imageURL + '" class="img-fluid">'
                        })
                        row += '</span>'
                        row += '<div class="more-wrapper">'
                        row += '<button class="project-btn-more">'
                        row += '<svg xmlns="http://www.w3.org/2000/svg" width="24"'
                        row += 'height="24" viewBox="0 0 24 24" fill="none"'
                        row += 'stroke="currentColor" stroke-width="2"'
                        row += 'stroke-linecap="round" stroke-linejoin="round"'
                        row += 'class="feather feather-more-vertical">'
                        row += '<circle cx="12" cy="12" r="1" />'
                        row += '<circle cx="12" cy="5" r="1" />'
                        row += '<circle cx="12" cy="19" r="1" />'
                        row += '</svg>'
                        row += '</button>'
                        row += '</div>'
                        row += '</div>'
                        row += '<div class="project-box-content-header">'
                        row += '<p class="box-content-header" style="color: white;font-size:18px;">' + value.LINE_CD + '</p>'
                        row += '<p class="box-content-subheader">PLAN | ' + value.QTY + '      ACT | ' + value.ACT_QTY + '</p>'
                        row += '</div>'
                        row += '<div class="box-progress-wrapper">'
                        row += '<p class="box-progress-header">Progress</p>'
                        row += '<div class="box-progress-bar">'
                        row += '<span class="box-progress"'
                        row += 'style="width: ' + result + '%; background-color: #14e32d"></span>'
                        row += '</div>'
                        row += '<p class="box-progress-percentage">' + result + '%</p>'
                        row += '</div>'
                        row += '</div>'
                        row += '</div>'
                        $("#contentProduction").html(row);
                    }
                })
            });
        }
    });
    $.ajax({
        type: "POST",
        url: "../dashboard/selDataProductionDetail",
        data: {
            data: $("#selDepartment").val()
        },
        "dataType": 'Json',
        success: function (data) {
            $.each(data, function (key, value) {
                $("#planQty").val(value.PLAN_QTY.toLocaleString());
                $("#actQty").val(value.ACT_QTY);
                $("#diffQty").val(value.DIFF_QTY);
            })
        }
    });
    await delay(4000);
    $(".wrapper").attr('style', 'display:none');
    // setInterval($(".wrapper").attr('style', 'display:none') , 5000);
    // $(".wrapper").attr('style', 'display:none');
}

