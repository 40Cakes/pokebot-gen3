# PokéBot-Gen3 on Fedora 45 Workstation

A step-by-step installation guide for 64-bit Fedora 45.

This guide covers:
- Installing system dependencies.
- Building and installing mGBA 0.10.5.
- Installing PokéBot-Gen3.
- Creating a desktop application shortcut.
- Adding a custom icon.

## 1. Update Fedora

Open Terminal:

```bash
sudo dnf upgrade --refresh
```

Restart if Fedora installs a new kernel.

## 2. Install basic dependencies

```bash
sudo dnf install python3 python3-pip python3-setuptools python3-tkinter portaudio-devel
```

These provide Python, Tkinter for the GUI, and PortAudio development files for audio support.

## 3. Enable RPM Fusion Free

mGBA needs FFmpeg development libraries. On Fedora, we use the matching RPM Fusion package rather than mixing Fedora's free FFmpeg development packages with RPM Fusion's FFmpeg libraries.

```bash
sudo dnf install https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm
```

## 4. Install mGBA build dependencies

```bash
sudo dnf install cmake gcc gcc-c++ make git pkgconf-pkg-config \
zlib-devel libpng-devel sqlite-devel libzip-devel \
libedit-devel elfutils-libelf-devel libepoxy-devel ffmpeg-devel
```

**Important:** Install `ffmpeg-devel` from RPM Fusion. Do not substitute Fedora's `libav*-free-devel` packages here.

## 5. Download mGBA 0.10.5 source

```bash
cd ~/Downloads

git clone --branch 0.10.5 --depth 1 https://github.com/mgba-emu/mgba.git
```

## 6. Configure the mGBA build

```bash
cd ~/Downloads/mgba

mkdir build
cd build

cmake .. \
  -DCMAKE_INSTALL_PREFIX=/usr/local \
  -DBUILD_SHARED=ON \
  -DBUILD_STATIC=OFF \
  -DBUILD_QT=OFF \
  -DBUILD_SDL=OFF \
  -DBUILD_PYTHON=OFF \
  -DCMAKE_POLICY_VERSION_MINIMUM=3.5
```

**Important verification:**

Near the end of the CMake output, look for:

```text
GIF/Video recording: ON
Static: OFF
Shared: ON
```

The FFmpeg feature must be enabled. If it says `OFF`, stop here and check that `ffmpeg-devel` installed successfully.

This is important because the PokéBot Python bindings need symbols provided by the FFmpeg-enabled mGBA build.

## 7. Compile mGBA

```bash
cmake --build . -j$(nproc)
```

This can take a few minutes.

## 8. Install mGBA system-wide

```bash
sudo cmake --install .
```

Register the library directory with Fedora's dynamic linker:

```bash
echo "/usr/local/lib64" | sudo tee /etc/ld.so.conf.d/mgba.conf

sudo ldconfig
```

Verify that Fedora can find the library:

```bash
ldconfig -p | grep libmgba
```

You should see an entry for `libmgba.so.0.10`.

Now verify the critical e-Reader symbol:

```bash
nm -D /usr/local/lib64/libmgba.so.0.10.5 | grep EReaderScanLoadImageA
```

You should see a line containing:

```text
EReaderScanLoadImageA
```

If that symbol is present, the critical mGBA build requirement is satisfied.

## 9. Download PokéBot-Gen3

Visit the official releases page:

https://github.com/40Cakes/pokebot-gen3/releases

Download the latest stable `pokebot-DATE.zip` release.

Extract the folder into:

```text
/home/YOUR_USERNAME/Documents/
```

For example:

```text
/home/YOUR_USERNAME/Documents/pokebot-20261128.0/
```

The version number will change as new releases become available.

## 10. Create the Python virtual environment

Open Terminal:

```bash
cd ~/Documents/pokebot-20261128.0
```

Create the virtual environment:

```bash
python3 -m venv .venv
```

Activate it:

```bash
source .venv/bin/activate
```

The terminal prompt should now show `(.venv)`.

## 11. Launch PokéBot

```bash
python pokebot.py
```

On the first launch, PokéBot checks its Python dependencies and installs the required packages. Approve the installation when prompted.

It also downloads its Python mGBA bindings.

Once the installation checks finish, the PokéBot GUI should appear.

**Congratulations! PokéBot-Gen3 is installed.**

## 12. Create a desktop application shortcut

The following commands create a launcher in your GNOME application menu.

This example assumes the extracted folder is named `pokebot-20261128.0`.

```bash
mkdir -p ~/.local/share/applications

cat > ~/.local/share/applications/pokebot.desktop <<EOF
[Desktop Entry]
Name=PokéBot Gen3
Comment=Pokémon Gen 3 Automation Bot
Exec=$HOME/Documents/pokebot-20261128.0/.venv/bin/python $HOME/Documents/pokebot-20261128.0/pokebot.py
Path=$HOME/Documents/pokebot-20261128.0
Terminal=true
Type=Application
Categories=Game;
EOF

chmod +x ~/.local/share/applications/pokebot.desktop
```

Search for **PokéBot Gen3** in the GNOME application menu.

## 13. Add a custom application icon (optional)

Place your PNG icon inside the PokéBot folder.

For example:

```text
/home/YOUR_USERNAME/Documents/pokebot-20261128.0/20902663.png
```

Add the icon to the launcher:

```bash
sed -i '/^Path=/a Icon='"$HOME"'/Documents/pokebot-20261128.0/20902663.png' ~/.local/share/applications/pokebot.desktop
```

The custom icon should now appear in the application menu.

You can also pin PokéBot to your GNOME dash/favorites.

---

## Launching PokéBot in the future

Once installed, simply open the GNOME application menu and launch **PokéBot Gen3**.

You no longer need to open Terminal or activate the virtual environment manually.

## Important backup advice

Before updating PokéBot, back up its `profiles` directory. It contains your bot profiles and associated data.

Keep backups of your actual game saves as well.

Enjoy hunting for those shinies!
