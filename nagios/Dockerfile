FROM jasonrivers/nagios:latest

COPY campus_docker.cfg /opt/nagios/etc/objects/campus_docker.cfg
RUN echo "cfg_file=/opt/nagios/etc/objects/campus_docker.cfg" >> /opt/nagios/etc/nagios.cfg
RUN /opt/nagios/bin/nagios -v /opt/nagios/etc/nagios.cfg
