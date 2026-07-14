<!-- <div class="background"></div> -->
<style>
  .time-label {
    font-size: 14px;
    position: absolute;
    top: -22px;
    color: white;
  }

  .point {
    width: 3px;
    height: 20px;
    background-color: #483D3F;
    border-radius: 10px;
  }

  .dataTables_wrapper.no-footer .dataTables_scrollBody {
    border-bottom: 0px solid #111;
  }
</style>
<img src="http://192.168.161.207/dashboardOPE/asset/img/1358904.png" style="position: absolute;width: 100%;height: 1296px;filter: blur(0px);background-size: cover;background-position: center;background-repeat: no-repeat;">
<nav class="navbar navbar-expand-custom navbar-mainbg" style="z-index:99999;margin-top: -6px;">
  <img src="http://192.168.161.207/tbkk_shopfloor_sys/asset/img_emp/robot3.gif" alt="Description of image" width="140" height="100">
  <img src=" http://192.168.161.219/DashboardQ/assets/img/tbkk.png" alt="Description of image" width="140" height="60">
  <span class="navbar-brand navbar-logo" style="background: #1f2e43e6;font-weight: 100;font-size: 2.2rem;letter-spacing: 2px;padding: 32px 10px;margin: 0px 20px;border-bottom-right-radius: 30px;border-bottom-left-radius: 30px;color: #ffffff;box-shadow: 0px 0px 10px 3px #030303;">Factory Monitoring Dashboard</span>
  <?php $date = date('Y-m-d'); ?>
  <span style="font-size: 25px;color: #e9e9e9;padding: 0px 10px 0px 0px;"><?php echo $date ?></span>
  <span class="clock"></span>
  <button class="navbar-toggler" type="button" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <i class="fas fa-bars text-white"></i>
  </button>
  <div class="collapse navbar-collapse" id="navbarSupportedContent">
    <ul class="navbar-nav ml-auto">
      <div class="hori-selector">
        <div class="left"></div>
        <div class="right"></div>
      </div>
      <li class="nav-item active">
        <a class="nav-link" href="http://192.168.161.207/dashboardOPE/"><i class='bx bxs-dashboard'></i>Factory Production</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="http://192.168.161.219/DashboardQ/"><i class='bx bxl-quora'></i>Performance Evaluation</a>
      </li>
    </ul>
  </div>
</nav>
<div class="container" style="position: relative;padding: 30px 15px;margin: 0px;max-width: 100%;width: 100%;background: #1f2e43e6;">
  <div class="row">
    <!-- <img -->
    <!-- <div class="col-6">
      <div class="row">
        <div class="col-4">
          <div class="sm-circle-chart">
            <svg viewBox="0 0 35.83098862 35.83098862" width="250" height="250" xmlns="http://www.w3.org/2000/svg" style="width: 100%;height: 254px;">
              <circle class="sm-circle-chart__background" stroke-width="8" fill="none" cx="17.91549431" cy="18" r="14"></circle>
              <circle id="PEROPECHART" class="sm-circle-chart__circle" stroke-width="5" stroke-dasharray="0" stroke-linecap="none" fill="none" cx="17.91549431" cy="18" r="14"></circle>
              <g class="sm-circle-chart__info">
                <text id="PEROPE" class="sm-circle-chart__percent" x="16.91549431" y="18.5" alignment-baseline="central" text-anchor="middle" font-size="8"></text>
              </g>
            </svg>
            <label class="sm-circle-chart__title" style="margin-bottom: 1rem;font-weight: 800;fill: #fff;color: #ffffff;font-size: 35px;">OPE</label>
          </div>
        </div>
        <div class="col-3" style="max-width: 20%;">
          <div class="sm-circle-chart">
            <svg viewBox="0 0 35.83098862 35.83098862" width="170" height="170" xmlns="http://www.w3.org/2000/svg">
              <circle class="sm-circle-chart__background" stroke-width="8" fill="none" cx="18" cy="18" r="14"></circle>
              <circle id="PERACHART" class="sm-circle-chart__circle" stroke-width="5" stroke-dasharray="0" stroke-linecap="none" fill="none" cx="18" cy="18" r="14"></circle>
              <g class="sm-circle-chart__info">
                <text id="PERA" class="sm-circle-chart__percent" x="16.91549431" y="18.5" alignment-baseline="central" text-anchor="middle" font-size="8"></text>
              </g>
            </svg>
            <label class="sm-circle-chart__title" style="font-weight: 100;margin-top: 15%;font-size: 30px;">Availability</label>
          </div>
        </div>
        <div class="col-3">
          <div class="sm-circle-chart">
            <svg viewBox="0 0 35.83098862 35.83098862" width="170" height="170" xmlns="http://www.w3.org/2000/svg">
              <circle class="sm-circle-chart__background" stroke-width="8" fill="none" cx="18" cy="18" r="14"></circle>
              <circle id="PERPCHART" class="sm-circle-chart__circle" stroke-width="5" stroke-dasharray="0" stroke-linecap="none" fill="none" cx="18" cy="18" r="14"></circle>
              <g class="sm-circle-chart__info">
                <text id="PERP" class="sm-circle-chart__percent" x="16.91549431" y="18.5" alignment-baseline="central" text-anchor="middle" font-size="8"></text>
              </g>
            </svg>
            <label class="sm-circle-chart__title" style="font-weight: 100;margin-top: 15%;font-size: 30px;">performance</label>
          </div>
        </div>
        <div class="col-2">
          <div class="sm-circle-chart">
            <svg viewBox="0 0 35.83098862 35.83098862" width="170" height="170" xmlns="http://www.w3.org/2000/svg">
              <circle class="sm-circle-chart__background" stroke-width="8" fill="none" cx="18" cy="18" r="14"></circle>
              <circle id="PERQCHART" class="sm-circle-chart__circle" stroke-width="5" stroke-dasharray="0" stroke-linecap="none" fill="none" cx="18" cy="18" r="14"></circle>
              <g class="sm-circle-chart__info">
                <text id="PERQ" class="sm-circle-chart__percent" x="16.91549431" y="18.5" alignment-baseline="central" text-anchor="middle" font-size="8"></text>
              </g>
            </svg>
            <label class="sm-circle-chart__title" style="margin-left: 25%;margin-top: 20%;font-weight: 100;font-size: 30px;">Quality</label>
          </div>
        </div>
        <img style="margin: -12% 0% 0% 22%;" src="http://192.168.161.207/dashboardOPE/asset/img/line1.png" alt="Description of image" width="810" height="120" style="margin: -12% 0% 0% 22%;">
      </div>
    </div> -->
    <div class="col-12" style="margin-top: -0.85%;z-index: 9;">
      <div class="row">
        <div class="col-4" style="text-align: center;">
          <label class="sm-circle-chart__title" style="margin-bottom: 0rem;font-weight: 500;fill: #fff;color: #ffffff;font-size: 30px;">Utilization Ratio</label>
          <figure>
            <svg width="270" height="170" viewBox="-5 0 350 200" xmlns="http://www.w3.org/2000/svg" style="width: 100%;">
              <path d="M320 170c0-82.843-67.157-150-150-150S20 87.157 20 170" stroke="rgba(83 94 110)" stroke-width="50" fill="none" fill-rule="evenodd" stroke-linecap="round" style="width: 100px;stroke: rgb(23 34 50);filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.25)) drop-shadow(0 1px rgba(255, 255, 255, 0.08));"></path>
            </svg>
            <svg style="filter: drop-shadow(0 0px 5px #22ffcc);" width="285" height="170" viewBox="-5 0 350 200" xmlns="http://www.w3.org/2000/svg">
              <path class="pie-chart-line" d="M320 170c0-82.843-67.157-150-150-150S20 87.157 20 170" stroke="#07fee9" stroke-width="35" stroke-dashoffset="-471" stroke-dasharray="471" fill="none" fill-rule="evenodd" stroke-linecap="round" style="stroke-dashoffset: -117.75;"></path>
            </svg>
            <div class="text">
              <div class="percent" id="utilizationPer">
              </div>
            </div>
          </figure>
        </div>
        <div class="col-8" style=" text-align: center;">
          <!-- <img src="http://192.168.161.207/dashboardOPE/asset/img/line2.png" alt="Description of image" width="280" height="280" style="position: absolute;margin: -9% 0% 0% 53%;"> -->
          <label class="sm-circle-chart__title" style="margin-left: 61%;margin-bottom: 0rem;font-weight: 500;fill: #fff;color: #ffffff;font-size: 30px;">Production Line Status</label>
          <div class="row" style="margin-top: 13px;padding: 17px 5px;">
            
            <div class="col-4">
            </div>
            <div class="col-4">
              <img style="margin: -15% -4%;" src="http://192.168.161.207/dashboardOPE/asset/img/fadaaccbe42be76393b341017b7353-unscreen.gif" width="350" height="250" alt="Description of the image">
            </div>
            <div class="col-4">
              <div class="row">
                <div class="col-5">
                  <div class="switch">
                    <input type="checkbox" checked onclick="return false;">
                    <label for="toggle"><i></i></label>
                    <span></span>
                  </div>
                </div>
                <div class="col-2" style="align-content: center;" id="LINEOn">
                </div>
                <div class="col-3" style="align-content: center;">
                  <span class="complete" style="font-size: 30px;color: #ffffff;font-weight: 600;">Line</span>
                </div>
                <div class="col-2">
                </div>
                <div class="col-5">
                  <div class="switch">
                    <input type="checkbox" name="toggle">
                    <label for="toggle"><i style="display: block;height: 41px;width: 41px;position: absolute;left: 2px;top: 3px;z-index: 2;border-radius: inherit;background: #283446;background: linear-gradient(#ff0c0c, #ff057b);box-shadow: 0px 0px 15px 0px red;-webkit-transition: all .5s ease;transition: all .5s ease;"></i></label>
                    <span style="content: '';display: inline-block;position: absolute;width: 18px;height: 18px;border-radius: 10px;left: 111px;-webkit-transition: all .5s ease;transition: all .5s ease;z-index: 2;background: #ff0d0d;background: gradient-gradient(#ffffff, #77a1b9);box-shadow: 0px 0px 10px 0px #ff125d;"></span>
                  </div>
                </div>
                <div class="col-2" style="align-content: center;" id="LINEOff">
                </div>
                <div class="col-3" style="align-content: center;">
                  <span class="complete" style="font-size: 30px;color: #ffffff;font-weight: 600;">Line</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12" style="margin-top: 05px;">
        <span class="complete" style="    font-size: 30px;
    color: #72ff00;
    font-weight: 600;">Production Progress</span>
        <div class="row" style="margin-top: 1%;">
          <div class="col-12">
            <div class="progress2 progress-moved" style="margin-top: 1%; margin-bottom: 3%; position: relative;">
              <!-- Time Labels -->
              <div class="time-label" style="left: 0%;">08</div>
              <div class="time-label" style="left: 7.692%;">10</div>
              <div class="time-label" style="left: 15.384%;">12</div>
              <div class="time-label" style="left: 23.077%;">14</div>
              <div class="time-label" style="left: 30.769%;">16</div>
              <div class="time-label" style="left: 38.461%;">18</div>
              <div class="time-label" style="left: 46.154%;">20</div>
              <div class="time-label" style="left: 53.846%;">22</div>
              <div class="time-label" style="left: 61.538%;">00</div>
              <div class="time-label" style="left: 69.231%;">02</div>
              <div class="time-label" style="left: 76.923%;">04</div>
              <div class="time-label" style="left: 84.615%;">06</div>
              <div class="time-label" style="left: 92%;">08</div>

              <!-- Progress Bar -->
              <div class="progress-bar2" id="totalActual" style="width: 100%; background-color: #4caf50;">
                <div class="point"></div>
              </div>

              <!-- Current Time Line -->
              <div id="current-time-line" style="position: absolute; top: 0px; bottom: 0px; width: 4px; background: red; box-shadow: red 0px 0px 5px 0px; left: 31.8331%; transform: translateX(-50%);"></div>

              <!-- Current Time Text -->
              <div id="current-time-text" style="position: absolute;bottom: -26px;left: 31.769%;font-size: 15px;color: red;font-weight: bold;transform: translateX(-50%);">00:00</div>
            </div>
          </div>

          <script>
            function updateCurrentTimeLine() {
              // กำหนดเวลาปัจจุบัน
              const now = new Date();
              const hours = now.getHours();
              const minutes = now.getMinutes();
              const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
              const currentTime = hours + minutes / 60; // แปลงเป็นชั่วโมง เช่น 15.8

              // ช่วงเวลาต่างๆ พร้อมตำแหน่ง % บน Progress Bar
              const timePoints = [{
                  time: 8,
                  position: 0
                },
                {
                  time: 10,
                  position: 8.692
                },
                {
                  time: 12,
                  position: 16.384
                },
                {
                  time: 14,
                  position: 24.077
                },
                {
                  time: 16,
                  position: 31.769
                },
                {
                  time: 18,
                  position: 39.461
                },
                {
                  time: 20,
                  position: 47.154
                },
                {
                  time: 22,
                  position: 54.846
                },
                {
                  time: 24,
                  position: 62.538
                }, // 00:00 นับเป็น 24
                {
                  time: 2,
                  position: 70.231
                },
                {
                  time: 4,
                  position: 77.923
                },
                {
                  time: 6,
                  position: 85.615
                },
                {
                  time: 8,
                  position: 95
                }
              ];

              // หาคู่เวลา ที่ครอบคลุมเวลาปัจจุบัน
              let prev = timePoints[0];
              let next = timePoints[1];

              for (let i = 1; i < timePoints.length; i++) {
                if (currentTime >= timePoints[i - 1].time && currentTime <= timePoints[i].time) {
                  prev = timePoints[i - 1];
                  next = timePoints[i];
                  break;
                }
              }

              // คำนวณตำแหน่งเส้นแดง
              const timeDiff = next.time - prev.time;
              const percentDiff = next.position - prev.position;
              const timePassed = currentTime - prev.time;
              const position = prev.position + (timePassed / timeDiff) * percentDiff;

              // อัปเดตตำแหน่งเส้น
              document.getElementById("current-time-line").style.left = position + "%";
              document.getElementById("current-time-text").style.left = position + "%";
              document.getElementById("current-time-text").innerText = formattedTime;
            }

            updateCurrentTimeLine();
            setInterval(updateCurrentTimeLine, 60000); 
          </script>
          <!-- <div class="progress-bar3" id="totalActual2" style="width: 41%;box-shadow: rgb(54, 255, 183) 0px 0px 5px 0px;background: linear-gradient(90deg, rgb(0, 240, 255), rgb(55, 255, 180));animation: 6s ease 0s 1 normal none running progressAnimation;display: flex;justify-content: right;height: 68%;color: rgb(0, 0, 0);font-size: 16px;font-weight: bold;padding: 0px 5px;">
              </div> -->
          <div class="col-12" style="margin-top: -33px;">
            <div class="row">
              <div class="col-3">
                <span class="complete" style="font-size: 24px;color: #ffffff;font-weight: 600;">Plan</span>
              </div>
              <div class="col-3">
                <span class="complete" style="font-size: 24px;color: #ffffff;font-weight: 600;">Actual</span>
              </div>
              <div class="col-3">
                <span class="complete" style="font-size: 24px;color: #ffffff;font-weight: 600;">Diff</span>
              </div>
              <div class="col-3">
                <span class="complete" style="font-size: 24px;color: #ffffff;font-weight: 600;">Remain</span>
              </div>
              <div class="col-3" id="totalPlan">
              </div>
              <div class="col-3" id="totalAct">
              </div>
              <div class="col-3" id="totalDiff">
              </div>
              <div class="col-3" id="totalRemain">
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr>
    </div>
    <div class="col-6" style="margin-top: 15px;">
      <div class="row">
        <div class="col-12">
          <div class="boxData" style="padding: 11px 10px 0px 10px;border-width: 1px;border-style: solid;border-radius: 100px;border-image: linear-gradient(90deg, #00f0ff, #37ffb4) 1;">
            <span class="complete" style="font-size: 20px;color: #2fe5cd;font-weight: 600;">OPE Accumulate</span>
            <div id="chartOEE">
            </div>
          </div>
        </div>
        <div class="col-12" style="margin-top: 9px;">
          <div class="boxData" style="padding: 11px 10px 0px 10px;border-width: 1px;border-style: solid;border-radius: 100px;border-image: linear-gradient(90deg, #00f0ff, #37ffb4) 1;">
            <span class="complete" style="font-size: 20px;color: #2fe5cd;font-weight: 600;">Man Power</span>
            <div id="chartMan">
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-6" style="margin-top: 15px;">
      <div class="boxData" style="margin-top: 0%;height: 702px;background: #172232;padding: 10px 15px 0px 15px;border-radius: 10px;box-shadow: 0px 0px 5px 0px #000000;">
        <div class="row">
          <div class="col-4">
            <span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 600;padding: 7px 5px;">TOP LOSS TIME</span>
          </div>
          <div class="col-8" style="text-align: right;" id="dataSumLoss">


          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <table id="datatableLossStatus" class="table table-hover responsive nowrap" style="width:100%; margin-top: 2%;">
              <thead style="background: #ffffff00;">
                <tr>
                  <th>No</th>
                  <th>Loss Code</th>
                  <th>Loss Detail</th>
                  <th>Loss Time ( Mins )</th>
                  <!-- <th>Status</th> -->
                </tr>
              </thead>
              <tbody>
                </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  </div>
</div>
</div>