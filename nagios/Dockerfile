FROM jasonrivers/nagios:latest

# Install lightweight Docker CLI for Nagios Event Handler self-healing
RUN curl -fsSL https://download.docker.com/linux/static/stable/x86_64/docker-26.1.4.tgz -o /tmp/docker.tgz \
    && tar xzvf /tmp/docker.tgz --strip 1 -C /usr/local/bin docker/docker \
    && rm -f /tmp/docker.tgz

# Copy Self-Healing Event Handler script & normalize line endings
RUN mkdir -p /opt/nagios/libexec/eventhandlers
COPY plugins/self_heal.sh /opt/nagios/libexec/eventhandlers/self_heal.sh
RUN sed -i 's/\r$//' /opt/nagios/libexec/eventhandlers/self_heal.sh \
    && chmod +x /opt/nagios/libexec/eventhandlers/self_heal.sh

# Enable event handlers & load Smart Campus config
COPY campus_docker.cfg /opt/nagios/etc/objects/campus_docker.cfg
RUN sed -i 's/\r$//' /opt/nagios/etc/objects/campus_docker.cfg \
    && echo "enable_event_handlers=1" >> /opt/nagios/etc/nagios.cfg \
    && echo "cfg_file=/opt/nagios/etc/objects/campus_docker.cfg" >> /opt/nagios/etc/nagios.cfg \
    && /opt/nagios/bin/nagios -v /opt/nagios/etc/nagios.cfg
